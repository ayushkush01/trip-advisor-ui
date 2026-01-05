import { Box, Button, Image, Text, VStack } from '@chakra-ui/react'
import React from 'react'

const Homeeight = () => {
  return (
    <Box w="100%" bg="var(--abee-surface)" mt="40px" pb="50px">
      <Box
        w="90%"
        m="auto"
        display={["block", "flex"]}
        justifyContent="space-between"
        alignItems="center"
        gap="30px"
        p="24px"
        borderRadius="24px"
        border="1px solid var(--abee-border)"
        boxShadow="md"
        bg="linear-gradient(135deg,#fff7e6 0%, #ffffff 70%)"
      >
        <VStack align="flex-start" spacing="12px" w={["100%", "45%"]}>
          <Text fontSize="30px" fontWeight="800">
            Things to know before you go
          </Text>
          <Text color="var(--abee-subtle)" fontSize="md">
            A quick trust checklist you can reuse for any place: safety notes, peak hours, and how locals navigate quietly.
          </Text>
          <Button
            p="12px 18px"
            color="var(--abee-text)"
            rounded="16px"
            bg="var(--abee-accent)"
            fontWeight="700"
            _hover={{ bg: "#ffd472" }}
          >
            View the guide
          </Button>
        </VStack>
        <Box w={["100%", "50%"]}>
          <Image
            w="100%"
            borderRadius="18px"
            h="320px"
            objectFit="cover"
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
            alt="AreaBee guide"
          />
        </Box>
      </Box>
    </Box>
  )
}

export default Homeeight
