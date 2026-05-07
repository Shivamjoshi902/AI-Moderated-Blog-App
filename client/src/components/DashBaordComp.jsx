import axios from 'axios';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';

const DashBaordComp = () => {

    const [userData, setUserData] = useState([]);
    const [blogsData, setBlogsData] = useState([]);
    const [commentsData, setCommetsData] = useState([]);

    const [totalUsers, setTotalUser] = useState(0);
    const [totalBlogPosts, setTotalBlogPost] = useState(0);
    const [totalComments, setTotalComments] = useState(0);

    const [lastMonthUsers, setLastMonthUsers] = useState(0);
    const [lastMonthPosts, setLastMonthsPost] = useState(0);
    const [lastMonthComments, setLastMonthComments] = useState(0);

    const { user } = useSelector((state) => state.userSliceApp);




    useEffect(() => {

        const fetchUser = async () => {
            try {
                const fetchUserDetails = await axios.get(`/api/user/getusers?user=5`, {
                    headers: {
                        Authorization: user.token
                    }
                });

                if (fetchUserDetails.status === 200) {
                    setUserData(fetchUserDetails.data.user)
                    setTotalUser(fetchUserDetails.data.countUser)
                    setLastMonthUsers(fetchUserDetails.data.lastMonthUsers)
                }

            } catch (error) {
                toast.error(error.message)
                console.log(error.message);
            }
        }

        const fetchBlog = async () => {
            try {
                const fetchBlogDetails = await axios.get(`/api/blog/get-all-blogs?limit=5`);

                if (fetchBlogDetails.status === 200) {
                    setBlogsData(fetchBlogDetails.data.blogs)
                    setTotalBlogPost(fetchBlogDetails.data.countBlogs)
                    setLastMonthsPost(fetchBlogDetails.data.lastMonthBlogs)
                }
            } catch (error) {
                toast.error(error.message);
                console.log(error.message);
            }
        }

        const fetchComments = async () => {
            try {
                const fetchCommentDetails = await axios.get(`/api/comment/get-all-comments?limitComments=5`, {
                    headers: {
                        Authorization: user.token
                    }
                });
                if (fetchCommentDetails.status === 200) {
                    setCommetsData(fetchCommentDetails.data.comments)
                    setTotalComments(fetchCommentDetails.data.countDocument)
                    setLastMonthComments(fetchCommentDetails.data.lastMonthComment);
                }
            } catch (error) {
                toast.error(error.message);
                console.log(error.message);
            }
        }

        if (user.isAdmin) {
            fetchUser();
            fetchBlog();
            fetchComments();
        }

    }, [user]);


    return (
        <div className="w-full min-h-screen p-6">

            <h1 className="text-3xl font-bold mb-8">
                Admin Dashboard
            </h1>

            {/* Stats Cards */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                <div className="border rounded-xl p-5 shadow-sm">
                    <h2 className="text-lg font-semibold">
                        Total Users
                    </h2>

                    <p className="text-3xl font-bold mt-3">
                        {totalUsers}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                        +{lastMonthUsers} this month
                    </p>
                </div>

                <div className="border rounded-xl p-5 shadow-sm">
                    <h2 className="text-lg font-semibold">
                        Total Blogs
                    </h2>

                    <p className="text-3xl font-bold mt-3">
                        {totalBlogPosts}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                        +{lastMonthPosts} this month
                    </p>
                </div>

                <div className="border rounded-xl p-5 shadow-sm">
                    <h2 className="text-lg font-semibold">
                        Total Comments
                    </h2>

                    <p className="text-3xl font-bold mt-3">
                        {totalComments}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                        +{lastMonthComments} this month
                    </p>
                </div>

            </div>

            {/* Recent Blogs */}

            <div className="mt-10">

                <h2 className="text-2xl font-semibold mb-5">
                    Recent Blogs
                </h2>

                <div className="grid gap-4">

                    {
                        blogsData &&
                        blogsData.map((blog) => {

                            return (

                                <div
                                    key={blog._id}
                                    className="border rounded-lg p-4 flex justify-between items-center"
                                >

                                    <div>
                                        <h3 className="font-semibold text-lg">
                                            {blog.blogTitle}
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            {blog.blogCategory}
                                        </p>
                                    </div>

                                </div>
                            );
                        })
                    }

                </div>

            </div>

        </div>
    )
}

export default DashBaordComp;