/*
 * Vencord, a Discord client mod
 * Copyright (c) 2024 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import "./style.css";

import { ApplicationCommandInputType } from "@api/Commands";
import { Button } from "@components/Button";
import ErrorBoundary from "@components/ErrorBoundary";
import { copyToClipboard } from "@utils/clipboard";
import definePlugin from "@utils/types";
import { RenderModalProps } from "@vencord/discord-types";
import { findByPropsLazy } from "@webpack";
import { closeModal, Modal, openModal, showToast, UserStore, useState } from "@webpack/common";

const AUTHOR = { name: "dngx", id: 0n };

const TokenManager = findByPropsLazy("getToken");
const MODAL_KEY = "vc-gettoken";

const PluginInfo = ErrorBoundary.wrap(() => (
    <div className="vc-gettoken-about">
        <div className="vc-gettoken-about-author">
            <div className="vc-gettoken-about-avatar" aria-hidden="true">dngx</div>
            <div className="vc-gettoken-about-identity">
                <span className="vc-gettoken-about-name">{AUTHOR.name}</span>
                <span className="vc-gettoken-about-caption">Tác giả GetToken</span>
            </div>
        </div>
        <a
            className="vc-gettoken-about-source"
            href="https://github.com/Nhqdung/getToken"
            target="_blank"
            rel="noreferrer noopener"
        >
            Mã nguồn trên GitHub
        </a>
    </div>
), { noop: false });

const TokenDialog = ErrorBoundary.wrap(({ modalProps, token }: { modalProps: RenderModalProps; token: string; }) => {
    const [visible, setVisible] = useState(false);
    const [copyState, setCopyState] = useState<"idle" | "copying" | "copied" | "error">("idle");
    const user = UserStore.getCurrentUser();

    async function copyToken() {
        setCopyState("copying");
        try {
            await copyToClipboard(token);
            setCopyState("copied");
        } catch {
            setCopyState("error");
        }
    }

    return (
        <Modal
            {...modalProps}
            title="Token tài khoản"
            subtitle="Phiên đăng nhập hiện tại"
            size="sm"
            actions={[
                { text: "Đóng", variant: "secondary", onClick: modalProps.onClose },
                {
                    text: copyState === "copied" ? "Đã sao chép" : "Sao chép token",
                    variant: "primary",
                    onClick: copyToken,
                    loading: copyState === "copying",
                    disabled: copyState === "copying"
                }
            ]}
        >
            <div className="vc-gettoken">
                {user && (
                    <div className="vc-gettoken-account">
                        <img src={user.getAvatarURL()} alt="" width={40} height={40} />
                        <div className="vc-gettoken-identity">
                            <span className="vc-gettoken-name">{user.globalName || user.username}</span>
                            <span className="vc-gettoken-username">@{user.username}</span>
                        </div>
                    </div>
                )}
                <div className="vc-gettoken-label">
                    <span>Token đăng nhập</span>
                    <Button
                        variant="secondary"
                        size="small"
                        aria-controls="vc-gettoken-value"
                        aria-expanded={visible}
                        onClick={() => setVisible(!visible)}
                    >
                        {visible ? "Ẩn token" : "Hiện token"}
                    </Button>
                </div>
                <div
                    id="vc-gettoken-value"
                    className="vc-gettoken-value"
                    aria-label={visible ? "Token đăng nhập" : "Token đang được ẩn"}
                    tabIndex={0}
                >
                    {visible ? token : "••••••••••••••••••••••••••••••••"}
                </div>
                <p className="vc-gettoken-hint">Token cho phép truy cập tài khoản của bạn.</p>
                <div className="vc-gettoken-status" role="status" data-error={copyState === "error"}>
                    {copyState === "error" && "Ghi clipboard thất bại. Thử sao chép lại."}
                    {copyState === "copied" && "Token đã được sao chép vào clipboard"}
                </div>
            </div>
        </Modal>
    );
}, { noop: false });

export default definePlugin({
    name: "GetToken",
    description: "Xem và sao chép token tài khoản hiện tại bằng /token.",
    authors: [AUTHOR],
    dependencies: ["CommandsAPI"],
    tags: ["Commands", "Utility"],
    settingsAboutComponent: PluginInfo,

    stop() {
        closeModal(MODAL_KEY);
    },

    commands: [
        {
            name: "token",
            description: "Mở hộp thoại token tài khoản hiện tại",
            inputType: ApplicationCommandInputType.BUILT_IN,

            execute() {
                try {
                    const token: unknown = TokenManager.getToken();
                    if (typeof token !== "string" || !token.trim()) {
                        showToast({ text: "Phiên hiện tại chưa có token", variant: "critical" });
                        return;
                    }

                    openModal(modalProps => <TokenDialog modalProps={modalProps} token={token} />, { modalKey: MODAL_KEY });
                } catch {
                    showToast({ text: "Không mở được token. Thử tải lại Discord.", variant: "critical" });
                }
            },
        },
    ],
});
