import { Box, Image, Text, Tag, TagLabel } from "@chakra-ui/react";

function Homefour(){

    const data= [
        {
            id: 1,
            img: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=600&q=80",
            title: "Static map preview",
            area: "Jayanagar, Bengaluru",
            context: "See key turns and quiet lanes before you go. Static preview only.",
            tag: "Map (placeholder)"
        },
        {
            id: 2,
            img: "https://images.unsplash.com/photo-1529429617124-aee1118fd83e?auto=format&fit=crop&w=600&q=80",
            title: "Safe exits & lighting",
            area: "Rajouri Garden, Delhi",
            context: "Well-lit stretch till 11pm; metro gate 4 is usually calmer.",
            tag: "Helpful for late evenings"
        },
        {
            id: 3,
            img: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=600&q=80",
            title: "Local favorite lane",
            area: "Fort, Mumbai",
            context: "Evening tea spots, slower traffic after 8pm, police chowki nearby.",
            tag: "Local favorite"
        },
        {
            id: 4,
            img: "https://images.unsplash.com/photo-1529429617124-aee1118fd83e?auto=format&fit=crop&w=600&q=80",
            title: "Quiet work corner",
            area: "Kondapur, Hyderabad",
            context: "Cafés with sockets; relatively peaceful before lunch rush.",
            tag: "Good for work"
        }
    ]

    return <Box w="85%" m="auto" textAlign="left" mt="40px">
        <Text fontWeight="700" fontSize='2xl'>Local essentials & map check</Text>
        <Text color="var(--abee-subtle)" fontSize='sm' mt="6px">Static preview only—no live map. Use as a heads-up before you head out.</Text>
        <Box display="grid" justifyContent="space-between" gridTemplateColumns="repeat(4, 1fr)" gap="15px" mt="15px">
            {data && data.map((el)=>{
                return <Box key={el.id} bg="var(--abee-surface)" border="1px solid var(--abee-border)" rounded="16px" overflow="hidden" boxShadow="sm">
                    <Image src={el.img} alt={el.title} h="150px" w="100%" objectFit="cover" />
                    <Box p="12px" textAlign="left">
                        <Text fontWeight="700" fontSize='md'>{el.title}</Text>
                        <Text color="var(--abee-subtle)" fontSize='sm'>{el.area}</Text>
                        <Text mt="8px" fontSize='sm'>{el.context}</Text>
                        <Tag mt="10px" size="sm" borderRadius="12px" bg="#fff7e6" color="#4a3215" border="1px solid var(--abee-accent)">
                            <TagLabel fontWeight="700">{el.tag}</TagLabel>
                        </Tag>
                    </Box>
                </Box>
            })}
        </Box>
    </Box>
}

export default Homefour;