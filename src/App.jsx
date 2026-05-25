import { Button, Stack, Heading, Text } from '@chakra-ui/react'

function App() {
  return (
    <Stack spacing={6} align="center" justify="center" h="100vh">
      <Heading color="teal.500">MiniHacks Edu アプリ開発</Heading>
      
      <Text fontSize="xl">テスト</Text>
      
      {}
      <Button colorScheme="teal" size="lg" shadow="md">
        送信する
      </Button>
    </Stack>
  )
}

export default App