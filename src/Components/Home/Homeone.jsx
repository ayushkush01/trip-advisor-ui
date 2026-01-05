import { SearchIcon } from "@chakra-ui/icons";
import { Box, Input, Text, Tag, TagLabel, HStack } from "@chakra-ui/react";

function Homeone() {
  return (
    <Box
      w="90%"
      m="auto"
      p="140px 40px 80px"
      background="linear-gradient(180deg,#fffdf7 0%, #f8f6f1 100%)"
      borderRadius="36px"
      mt="30px"
    >
      <Box textAlign="left" mb="24px" maxW="640px">
        <Text fontWeight="800" fontSize={["32px", "36px", "42px"]} lineHeight="1.1">
        Find places locals trust, across Indian neighborhoods.
        </Text>
        <Text mt="12px" color="var(--abee-subtle)" fontSize="lg">
          AreaBee spots are calmer, honest, and mapped by neighbors.
        </Text>
      </Box>
      <Box
        display="flex"
        rounded="24px"
        bg="var(--abee-surface)"
        p="12px 18px"
        w={["100%", "90%", "70%"]}
        alignItems="center"
        boxShadow="lg"
        border="1px solid var(--abee-border)"
      >
        <SearchIcon w={5} h={5} color="var(--abee-subtle)" />
        <Input
          border="none"
          placeholder="Search by area or vibe"
          size="lg"
          _focusVisible={{ boxShadow: "none" }}
        />
      </Box>
      <HStack mt="18px" spacing="12px" wrap="wrap">
        {["Quiet walks", "Late-night tea", "Safe for solo", "Couple-friendly"].map(
          (item) => (
            <Tag
              key={item}
              size="md"
              borderRadius="16px"
              bg="#fff7e6"
              color="#4a3215"
              border="1px solid var(--abee-accent)"
              px="12px"
              py="6px"
            >
              <TagLabel fontWeight="700">{item}</TagLabel>
            </Tag>
          )
        )}
      </HStack>
    </Box>
  );
}

export default Homeone;