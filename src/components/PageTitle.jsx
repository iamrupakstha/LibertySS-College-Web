import React, {useEffect} from 'react';

const PageTitle = ({title, description = ''}) => {
  const siteName = "Liberty SS/College, Birtamode";
  const fullTitle = title ? `${title} | ${siteName}` : siteName;

  useEffect(() => {
    document.title = fullTitle;

    if(description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if(metaDescription) {
        metaDescription.setAttribute('content', description);
      } else {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        metaDescription.setAttribute('content', description);
        document.head.appendChild(metaDescription);
      }
    }
  }, [title, description, fullTitle]);
  return null;
};

export default PageTitle;