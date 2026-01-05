import { Box } from '@chakra-ui/react'
import React from 'react'
import Homeeight from '../Components/Home/Homeeight'
import Homeone from '../Components/Home/Homeone'
import Homethree from '../Components/Home/Homethree'
import Homefour from '../Components/Home/Homefour'
import Homefive from '../Components/Home/Homefive'
import Hometwo from '../Components/Home/Hometwo'

const Home = () => {
  return (
    <Box>
      <Homeone />
      <Hometwo />
      <Homethree />
      <Homefour />
      <Homefive />
      <Homeeight />
    </Box>
  )
}

export default Home
