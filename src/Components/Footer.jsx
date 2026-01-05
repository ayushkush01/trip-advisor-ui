import { Box, Select, Text, HStack, VStack, Divider } from "@chakra-ui/react";

function Footer(){
    return <Box textAlign="left" bg="var(--abee-surface)" p="30px 0px" borderTop="1px solid var(--abee-border)">
        <Box w="90%" m="auto" display="grid" gridTemplateColumns={["1fr", "2fr 1fr"]} gap="30px">
            <Box display="grid" gap="20px" gridTemplateColumns={["1fr", "repeat(3, 1fr)"]}>
                <Box>
                    <Text fontSize='md' fontWeight="800">About AreaBee</Text>
                    <Text color="var(--abee-subtle)" fontWeight="500" fontSize='sm'>Why trust matters</Text>
                    <Text color="var(--abee-subtle)" fontWeight="500" fontSize='sm'>Our calm design principles</Text>
                    <Text color="var(--abee-subtle)" fontWeight="500" fontSize='sm'>Contact</Text>
                </Box>
                <Box>
                    <Text fontSize='md' fontWeight="800">Explore</Text>
                    <Text color="var(--abee-subtle)" fontWeight="500" fontSize='sm'>Discover places</Text>
                    <Text color="var(--abee-subtle)" fontWeight="500" fontSize='sm'>Share a note</Text>
                    <Text color="var(--abee-subtle)" fontWeight="500" fontSize='sm'>Community guidelines</Text>
                </Box>
                <Box>
                    <Text fontSize='md' fontWeight="800">Support</Text>
                    <Text color="var(--abee-subtle)" fontWeight="500" fontSize='sm'>Accessibility</Text>
                    <Text color="var(--abee-subtle)" fontWeight="500" fontSize='sm'>Feedback</Text>
                    <Text color="var(--abee-subtle)" fontWeight="500" fontSize='sm'>Report a concern</Text>
                </Box>
            </Box>
            <Box>
                <Text fontSize='md' fontWeight="800">Preferences</Text>
                <HStack spacing="12px" mt="10px">
                    <Select boxShadow='sm' rounded="12px" bg="white" fontWeight="bold" color="black" variant='outline' placeholder=' INR' />
                    <Select boxShadow='sm' rounded="12px" bg="white" fontWeight="bold" color="black" variant='outline' placeholder='India' />
                </HStack>
                <Text fontSize='sm' color="var(--abee-subtle)" mt="12px">No ads, no bookings  just local context.</Text>
            </Box>
        </Box>
        <Divider mt="24px" />
        <Box w="90%" m="auto" display="flex" mt="12px" justifyContent="space-between" flexWrap="wrap" gap="10px">
            <Text fontSize='xs' color="var(--abee-subtle)"> 2025 AreaBee. Built as a trust-first discovery prototype.</Text>
            <HStack spacing="18px">
                <Text fontWeight="600" textDecoration="underline" fontSize='sm'>Terms</Text>
                <Text fontWeight="600" textDecoration="underline" fontSize='sm'>Privacy</Text>
                <Text fontWeight="600" textDecoration="underline" fontSize='sm'>Cookies</Text>
            </HStack>
        </Box>
    </Box>
}

export default Footer;
