import { Text, Box, Button, VStack, HStack } from "@chakra-ui/react";

function Homethree() {
  const pillars = [
    {
      title: "Human notes",
      detail: "Real context like “quiet after 8pm” or “well-lit walkway”."
    },
    {
      title: "No pushy promos",
      detail: "We skip salesy banners so you can scan what matters quickly."
    },
    {
      title: "Trust tags",
      detail: "Filters for Safe, Budget, Couple-friendly, Solo, Work-friendly."
    }
  ];

  return (
    <Box
      w="90%"
      m="auto"
      mt="70px"
      display="flex"
      justifyContent="space-between"
      bg="#fff7e6"
      borderRadius="24px"
      p="32px"
      border="1px solid var(--abee-border)"
    >
      <Box textAlign="left" maxW="380px">
        <Text fontWeight="800" mt="10px" fontSize="28px" lineHeight="1.1">
          Why locals rely on AreaBee
        </Text>
        <Text fontWeight="500" fontSize="md" color="var(--abee-subtle)" mt="10px">
          Built to feel calmer and more honest than a travel ad.
        </Text>
        <Button
          mt="28px"
          fontWeight="700"
          color="var(--abee-text)"
          bg="var(--abee-accent)"
          rounded="18px"
          p="18px 22px"
          _hover={{ bg: "#ffd472" }}
        >
          Share your local tip
        </Button>
      </Box>
      <VStack align="stretch" spacing="14px" w="55%">
        {pillars.map((item) => (
          <Box
            key={item.title}
            bg="var(--abee-surface)"
            borderRadius="16px"
            p="14px 16px"
            border="1px solid var(--abee-border)"
            boxShadow="sm"
          >
            <HStack justifyContent="space-between">
              <Text fontWeight="800">{item.title}</Text>
              <Text color="#c99111" fontWeight="700">
                •
              </Text>
            </HStack>
            <Text fontSize="sm" color="var(--abee-subtle)" mt="4px">
              {item.detail}
            </Text>
          </Box>
        ))}
      </VStack>
    </Box>
  );
}

export default Homethree;