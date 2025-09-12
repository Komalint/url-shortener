import { storeClicks } from '@/db/apiClicks';
import { getLongUrl} from '@/db/apiUrls';
import useFetch from '@/hooks/use-fetch';
import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { FadeLoader, GridLoader } from 'react-spinners';

const RedirectLink = () => {

  const {id} = useParams();

  const {loading , data, fn } = useFetch(getLongUrl , id);

  const { loading: loadingStats, fn: fnStats} = useFetch(storeClicks,
    {id: data?.id,
    originalUrl: data?.original_url,}
  );


  useEffect(() => {
    fn()
  },[]);

  useEffect(() => {
    if(!loading && data)
      {fnStats();
    window.location.href = data.original_url;}
  }, [loading, data]);

  if (loading || loadingStats){
  return (
    <>
      <GridLoader width={"100%"} height={"70%"} color="#D4AF37"/>
      <br/>
      Redirecting...
    </>
  );
 }
  
 return null;
};

export default RedirectLink;
