import { Box, Center, Heading, Text, VStack } from '@gluestack-ui/themed';

export default function LibraryScreen() {
  return (
    <Center flex={1} bg="$backgroundLight0">
      <Box p="$4" width="100%" maxWidth="$96">
        <Heading size="xl" mb="$4">My Library</Heading>
        <VStack space="md">
          <Box p="$4" bg="$primary100" borderRadius="$md">
            <Text size="lg" bold>The Great Gatsby</Text>
            <Text size="sm">F. Scott Fitzgerald</Text>
          </Box>
          <Box p="$4" bg="$primary100" borderRadius="$md">
            <Text size="lg" bold>1984</Text>
            <Text size="sm">George Orwell</Text>
          </Box>
          <Box p="$4" bg="$primary100" borderRadius="$md">
            <Text size="lg" bold>To Kill a Mockingbird</Text>
            <Text size="sm">Harper Lee</Text>
          </Box>
        </VStack>
      </Box>
    </Center>
  );
}
