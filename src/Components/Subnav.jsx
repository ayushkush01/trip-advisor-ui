import { Box, Tag, TagLabel, Text, HStack } from "@chakra-ui/react";

function SubNav() {
  const tags = [
    // "Safe",
    // "Budget",
    // "Couple-friendly",
    // "Solo-ready",
    // "Work-friendly",
    // "Family"
  ];

  return (
    <Box
      id="discover"
      h="110px"
      w="90%"
      m="auto"
      pt="100px"
      mb="30px"
      display="flex"
      alignItems="center"
      justifyContent="space-between"
    >
      <Box textAlign="left">
        {/* <Text fontWeight="800" fontSize="26px">
          Curated by locals
        </Text>
        <Text color="var(--abee-subtle)" fontSize="sm">
          Filter by what matters most to you
        </Text> */}
      </Box>
      <HStack spacing="12px" wrap="wrap" justifyContent="flex-end">
        {tags.map((label) => (
          <Tag
            key={label}
            size="lg"
            borderRadius="18px"
            bg="#fff7e6"
            color="#4a3215"
            border="1px solid var(--abee-accent)"
            px="12px"
            py="6px"
          >
            <TagLabel fontWeight="700">{label}</TagLabel>
          </Tag>
        ))}
      </HStack>
    </Box>
  );
}
export default SubNav;