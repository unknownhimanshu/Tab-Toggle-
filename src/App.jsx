import  React , {useState} from 'react';
const CodeBracketIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2 inline-block">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75 16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" />
  </svg>
);

const UserCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2 inline-block">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
);

const CogIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2 inline-block">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0 0 15 0m-15 0a7.5 7.5 0 1 1 15 0m-15 0H3m18 0h-1.5m-15 0a7.5 7.5 0 1 1 15 0m-15 0H3m18 0h-1.5m-15 0a7.5 7.5 0 1 1 15 0m-15 0H3m18 0h-1.5" />
    </svg>
);

const  Tabs= ({items}) =>{
   const [activeIndex ,setActiveIndex] = useState(0);
   return(
    <div className="w-full max-w-2x1 mx-auto">
      <div classname="flex border-b border-gray-200">
        {items.map((item,index)=>(
          <butoon key={index}
          onClick={()=>setActiveIndex(index)}
          className={`py-3 px-6 text-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 -mb-px
              ${
                activeIndex === index
                  ? 'border-b-2 border-indigo-500 text-indigo-600' // Active tab style
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50' // Inactive tab style
              }`
            }
            aria-selected={activeIndex===index}
            role="tab"
          >
            {item.icon}
            {item.title}

          </butoon>
        ))}
      </div>
      <div
  className="p-5 bg-white rounded-b-lg border border-t-0 border-gray-200 shadow-sm"
  role="tabpanel"
  aria-labelledby={`tab-${activeIndex}`}
>
  {items[activeIndex] && items[activeIndex].content}
</div>

    </div>
   )
}
export default function App(){
  const tabItems = [
    {
      title: 'Profile',
      icon: <UserCircleIcon/>,
      content :(
        <div>
          <h3 className="text-xt font-semibold text-grey-800 mb-2">Profile Information</h3>
          <p className="text-grey-600">This is where you would display user profile details . You can include forms to edit the name, email, or other personal information. The content for each tab can be a simple string or a complex JSX component. </p>     
        </div>
      )
    },
    {
      title: 'Settings',
      icon: <CogIcon />,
      content: (
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Application Settings</h3>
          <p className="text-gray-600">Here, users could configure their application preferences, such as notification settings, theme (light/dark mode), or language. Each setting could be its own interactive component.</p>
        </div>
      )
    },
    {
      title: 'Source Code',
      icon: <CodeBracketIcon />,
      content: (
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Component Source</h3>
          <p className="text-gray-600">This panel could display information about the component itself, like a code snippet showing how it's used, version information, or links to documentation. It's a flexible system!</p>
        </div>
      )
    }
  ];
  return (
    <div className="bg-gray-100 min-h-screen font-sans p-4 sm:p-8 flex flex-col item-center">
      <div className="w--full">
        <h1 className="text-3x1 font-bold text-center text--gray-800 mb-2">React Tabs Components</h1>
        <p className="text-center text-gray-500 mb-8">Click on a tab to switch between content panels.</p>
        <Tabs items={tabItems}/>
      </div>
    </div>
  )
}