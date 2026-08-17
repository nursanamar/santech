<script setup lang="ts">
import type { User } from '@/types/user';
import { Avatar, Button, Container, Group, List, LoadingOverlay, Stack, Text, Title } from '@mantine-vue/core'
import { onMounted, ref } from 'vue';
import userService from '@/services/users';
import { useRouter } from 'vue-router';

const router = useRouter();

const isLoading = ref(true)

const users = ref<User[]>([])

onMounted(async () => {
  const fetchedUsers = await userService.getUsers();
  users.value = fetchedUsers;
  isLoading.value = false;
})

function handleSelectedUser(user: User) {
  router.push({ name: 'chat-room', params: { userId: user.id } });
}

</script>

<template>
  <Container size="sm" py="xl">
    <Stack>
      <Title>Select User</Title>
      <Text c="dimmed">Please select a user from the list below.</Text>

      <LoadingOverlay :visible="isLoading" />
      <List list-style-type="none" spacing="sm">
        <List.Item v-for="user in users" :key="user.id">
          <Button @click="handleSelectedUser(user)" variant="subtle" color="blue" fullWidth>
            <Group p="sm">
              <Avatar size="sm" :src="user.avatarUrl" alt="Avatar" />
              <Text>{{ user.name }}</Text>
            </Group>
          </Button>
        </List.Item>
      </List>
    </Stack>
  </Container>
</template>
