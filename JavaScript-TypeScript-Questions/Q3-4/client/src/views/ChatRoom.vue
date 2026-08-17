<script setup lang="ts">
import type { Chat } from '@/types/chat';
import type { User } from '@/types/user';
import { Text, Container, Box, Flex, Input, LoadingOverlay, Group, ScrollArea, ActionIcon } from '@mantine-vue/core';
import { onMounted, ref } from 'vue';
import userService from '@/services/users';
import { useRoute } from 'vue-router';
import ChatBuble from '@/components/ChatBuble.vue';
import { PhPaperPlaneRight } from '@phosphor-icons/vue'
import { createChatSocket } from '@/services/chatSocket';


const route = useRoute();

const currentUserId = parseInt(route.params.userId as string);;

const isLoading = ref(true)

const users = ref<User[]>([])

const messages = ref<Chat[]>([])

const messageInput = ref('')

const chatSocket = createChatSocket();

chatSocket.onNewMessage((message: Chat) => {
    messages.value.push(message);
});

onMounted(async () => {
    const fetchedUsers = await userService.getUsers();
    users.value = fetchedUsers;

    isLoading.value = false;
})

const onMessageSend = (msg: string) => {
    messageInput.value = '';
    chatSocket.sendMessage(currentUserId, msg);
}

</script>

<template>
    <Container size="sm" h="100vh">
        <LoadingOverlay :visible="isLoading" />
        <Flex direction="column" h="100%">
            <Box bg="blue" p="md" radius="md" c="white">
                <Text>Chat Room</Text>
            </Box>
            <Box flex="1" bg="gray.1" radius="md" mih="0">
                <ScrollArea p="md" style="height: 100%">
                    <Box v-for="message in messages" :key="message.id" mb="sm" id="message-{{ message.id }}">
                        <ChatBuble :message="message.text" :senderId="message.senderId"
                            :avatarUrl="users.find(user => user.id === message.senderId)?.avatarUrl || ''"
                            :isCurrentUser="message.senderId === currentUserId" :currentUserId="currentUserId" />
                    </Box>
                </ScrollArea>
            </Box>
            <Box bg="gray.0" p="md" radius="md">
                <Group>
                    <Box flex="1">
                        <Input v-model="messageInput" placeholder="Type your message..."
                            @keyup.enter="onMessageSend(messageInput)" multiline />
                    </Box>
                    <ActionIcon color="blue" variant="filled" @click="onMessageSend(messageInput)">
                        <PhPaperPlaneRight />
                    </ActionIcon>
                </Group>
            </Box>
        </Flex>
    </Container>
</template>