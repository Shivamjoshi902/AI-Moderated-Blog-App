import { useSelector } from 'react-redux';

const Footer = () => {

    const { theme } = useSelector((state) => state.themeSliceApp);

    return (
        <footer
            className={`border-t py-6 mt-10 ${
                theme === 'dark'
                    ? 'border-gray-700'
                    : 'border-gray-200'
            }`}
        >

            <div className="flex flex-col md:flex-row items-center justify-between w-[90%] md:w-[80%] mx-auto gap-3">

                <h1 className="text-lg font-semibold">
                    DraftCode
                </h1>

                <p className="text-sm text-gray-500 text-center">
                    © 2026 DevBlog. All rights reserved.
                </p>

            </div>

        </footer>
    );
};

export default Footer;