import React, { useEffect, useState } from 'react'
import Table from './table/Table';
import './profile.scss';
import AddPost from './addpost/AddPost';
import usePosts from '../../hooks/usePosts';

const columns = ["Title", "Body", "CreatedAt", "Edit", "Delete"];

export default function TabPosts() {
    const [isOpen, setIsOpen] = useState(false);
    const [refresh, setRefresh] = useState(false);
    const [type, setType] = useState("add");
    const [selectedRow, setSelectedRow] = useState(null);
    const { posts, refetch } = usePosts();

    useEffect(() => {
        refetch();
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelectedRow(null);
    }, [refetch, refresh])

    const handleEdit = (row) => {
        setIsOpen(!isOpen);
        setType("edit");
        setSelectedRow(row);
    }

    const handleDelete = async (row) => {
        try {
            const res = await fetch(`http://localhost:5000/api/posts/${row._id}`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                credentials: "include"
            });
            if (res.ok) {
                setRefresh(!refresh);
            }
        }
        catch (err) {
            console.error("Error deleting post:", err);
        }
    }

    return (

        <div className='table-wraper'>
            {isOpen && <AddPost type={type} selectedRow={selectedRow} setIsOpen={setIsOpen} refresh={refresh} setRefresh={setRefresh} />}
            <div className='table-controls'>
                <input type="text" placeholder="Search Posts..." />
                <button onClick={() => { setIsOpen(!isOpen); setType("add"); }}>Add New Post</button>
            </div>
            <Table
                columns={columns}
                rows={posts}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    )
}
