"use client";

import { Modal, Button, Descriptions, message } from 'antd';
import { useState } from 'react';

interface Props {
    visible: boolean;
    onClose: () => void;
    document: any;
}

export default function DocumentModal({ visible, onClose, document }: Props) {
    const [loading, setLoading] = useState(false);

    const analyze = async () => {
        setLoading(true);

        try {
            const res = await fetch("/api/analyze", {
                method: "POST",
            });

            const data = await res.json();
            message.success(data.message)
        } catch (e) {
            message.error("Ошибка анализа");
        }

        setLoading(false);
    };

    return (
        <Modal
            title="Информация о документе"
            open={visible}
            onCancel={onClose}
            footer={[
                <Button key="close" onClick={onClose}>Закрыть</Button>,
                <Button
                    key="analyze"
                    type="primary"
                    loading={loading}
                    onClick={analyze}
                >
                    Проанализировать
                </Button>
            ]}
        >
            <Descriptions bordered column={1} size="small">
                <Descriptions.Item label="Название файла">
                    {document.file_name}
                </Descriptions.Item>

                <Descriptions.Item label="Версия">
                    {document.version}
                </Descriptions.Item>

                <Descriptions.Item label="Размер">
                    {document.size}
                </Descriptions.Item>

                <Descriptions.Item label="Дата загрузки">
                    {document.upload_date}
                </Descriptions.Item>

                <Descriptions.Item label="Описание">
                    {document.description}
                </Descriptions.Item>
            </Descriptions>
        </Modal>
    );
}
