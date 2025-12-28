import React from 'react'
import "./DR.css";
import GroupsIcon from '@mui/icons-material/Groups';
import CommentIcon from '@mui/icons-material/Comment';
import ViewInArIcon from '@mui/icons-material/ViewInAr';
import PolylineIcon from '@mui/icons-material/Polyline';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';

const DR = () => {
  return (

    <section className='c-wrapper'>
      <div className='paddings innerWidth flexCenter c-container'>
        <p> <GroupsIcon sx={{ fontSize: 75 }} /> <br /> 30+ Users</p>
        <p>  <CommentIcon sx={{ fontSize: 75 }} /><br /> 200+ Comments</p>
        <p> <ViewInArIcon sx={{ fontSize: 75 }} /> <br />450+ Models</p>
        <p> <AccountTreeRoundedIcon sx={{ fontSize: 75 }} /> <br />30+ Versions</p>
      </div>
    </section>
  )
}

export default DR;