"use client";

import { Table, Space, Tag, Button } from 'antd';
import { useEffect, useState } from 'react';
import DocumentService from '@/services/documentService';
import DocumentModal from '@/components/DocumentModal';
import "./documents.css";

export default function DocumentsPage() {
    const [documents, setDocuments] = useState<any[]>([]);
    const [selectedDoc, setSelectedDoc] = useState<any>(null);
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        const loadDocs = async () => {
            const data = await DocumentService.getAllDocuments();
            const formatted = data.slice(0, 10).map((item: any) => ({
                id: item.id,
                file_name: item.title,
                version: item.id,
                size: (item.userId * 150) + " KB",
                upload_date: new Date().toLocaleDateString(),
                description: item.body,
            }));

            setDocuments(formatted);
        };

        loadDocs();
    }, []);

    const columns = [
        { title: 'Название файла', dataIndex: 'file_name', key: 'file_name' },
        { title: 'Версия', dataIndex: 'version', key: 'version' },
        { title: 'Размер', dataIndex: 'size', key: 'size' },
        { title: 'Дата загрузки', dataIndex: 'upload_date', key: 'upload_date' },

        {
            title: 'Действия',
            key: 'action',
            render: (_: any, record: any) => (
                <Space size="middle">
                    <Button
                        type="link"
                        onClick={() => {
                            setSelectedDoc(record);
                            setModalVisible(true);
                        }}
                    >
                        Подробнее
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <>
            <h1 style={{ padding: '20px', fontSize: '24px' }}>Документы</h1>

            <Table dataSource={documents} columns={columns} rowKey="id" />

            {selectedDoc && (
                <DocumentModal
                    visible={modalVisible}
                    onClose={() => setModalVisible(false)}
                    document={selectedDoc}
                />
            )}
        </>
    );
}
