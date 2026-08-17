<script setup lang="ts">
import { Group, Avatar, Paper, Text } from '@mantine-vue/core';

defineProps<{
    message: string;
    senderId: number;
    avatarUrl: string;
    isCurrentUser: boolean;
}>()

</script>

<template>
    <Group v-if="isCurrentUser" wrap="nowrap" align="flex-start" justify="flex-end">
        <Paper p="sm" radius="md" shadow="sm" bg="blue.3">
            <Text>{{ message }}</Text>
        </Paper>
        <Avatar :src="avatarUrl" alt="Avatar" />
    </Group>
    <Group v-else wrap="nowrap" align="flex-start">
        <Avatar :src="avatarUrl" alt="Avatar" />
        <Paper p="sm" radius="md" shadow="sm">
            <Text>{{ message }}</Text>
        </Paper>
    </Group>
</template>