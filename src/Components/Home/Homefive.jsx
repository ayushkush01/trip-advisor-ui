import { Box, Tag, TagLabel, Text, VStack, HStack } from "@chakra-ui/react";

function Homefive() {
  const notes = [
    {
      id: 1,
      title: "Evening walk stayed safe",
      body: "Lights stay on till late, steady police patrol, families around.",
      tags: ["Safe", "Family"],
      person: "Amrita · Bandra"
    },
    {
      id: 2,
      title: "Budget cafe with calm Wi‑Fi",
      body: "₹120 filter coffee, sockets by the window, staff okay with laptops.",
      tags: ["Budget", "Work-friendly"],
      person: "Danish · Indiranagar"
    },
    {
      id: 3,
      title: "Good for couples, not loud",
      body: "Low music, corner tables, no rushed billing. Walkable to the metro.",
      tags: ["Couple-friendly", "Quiet"],
      person: "Rhea · Delhi"
    }
  ];

  return (
    <Box bg="var(--abee-surface)" p="5px 0px" mt="50px" pb="40px">
      <Box w="90%" m="auto" textAlign="left" mt="30px">
        <Text fontWeight="800" fontSize="26px">
          What people say
        </Text>
        <Text color="var(--abee-subtle)" fontSize="md">
          Short, human notes instead of long marketing paragraphs.
        </Text>
        <Box
          display="grid"
          justifyContent="space-between"
          gridTemplateColumns={["1fr", "repeat(3, 1fr)"]}
          gap="15px"
          mt="15px"
        >
          {notes.map((note) => (
            <Box
              key={note.id}
              bg="#fff7e6"
              border="1px solid var(--abee-border)"
              borderRadius="18px"
              p="18px"
              boxShadow="sm"
            >
              <VStack align="start" spacing="10px">
                <HStack justifyContent="space-between" w="100%">
                  <Text fontWeight="800">{note.title}</Text>
                  <Text color="#c99111">★</Text>
                </HStack>
                <Text fontSize="sm" color="var(--abee-text)">
                  {note.body}
                </Text>
                <HStack spacing="8px" wrap="wrap">
                  {note.tags.map((tag) => (
                    <Tag
                      key={tag}
                      size="sm"
                      borderRadius="12px"
                      bg="var(--abee-surface)"
                      color="#4a3215"
                      border="1px solid var(--abee-accent)"
                      px="8px"
                    >
                      <TagLabel fontWeight="700">{tag}</TagLabel>
                    </Tag>
                  ))}
                </HStack>
                <Text fontSize="xs" color="var(--abee-subtle)">
                  {note.person}
                </Text>
              </VStack>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default Homefive;