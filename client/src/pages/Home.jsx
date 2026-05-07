import { useSelector } from 'react-redux';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Spinner from '../assests/spinner/Spinner';

const Home = () => {

  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const { theme } = useSelector((state) => state.themeSliceApp);

  useEffect(() => {

    const getAllBlogs = async () => {

      setLoading(true);

      try {

        const response = await axios.get(
          `/api/blog/get-all-blogs?limit=9`
        );

        if (response.status === 200) {
          setRecentBlogs(response.data.blogs);
        }

      } catch (error) {
        console.log(error.message);
      }

      setLoading(false);
    };

    getAllBlogs();

  }, []);

  return (
    <div className="min-h-screen">

      <h1 className='text-3xl font-bold text-center my-10'>
        Recent Blogs
      </h1>

      {
        loading ?

          <span className='flex justify-center w-full my-5'>
            <Spinner />
          </span>

          :

          <div className="flex flex-wrap px-5 w-full my-10 gap-6 justify-center">

            {
              recentBlogs &&
              recentBlogs.map((value) => {

                return (

                  <div
                    key={value._id}
                    className={`shadow-md border hover:scale-[99%] transition-all duration-300 w-96 rounded-xl pb-5 overflow-hidden ${theme === 'dark'
                        ? 'border-gray-700'
                        : 'border-gray-300'
                      }`}
                  >

                    <Link to={`/blog/${value.slug}`}>

                      <img
                        src={value.blogImgFile}
                        alt={value.blogTitle}
                        className='w-full h-60 object-cover'
                      />

                      <div className="px-4 py-3">

                        <p className='text-xl font-semibold mb-2'>
                          {value.blogTitle}
                        </p>

                        <span className='text-sm border px-4 py-1 rounded-full'>
                          {value.blogCategory}
                        </span>

                      </div>

                    </Link>

                  </div>
                );
              })
            }

          </div>
      }

    </div>
  );
};

export default Home;