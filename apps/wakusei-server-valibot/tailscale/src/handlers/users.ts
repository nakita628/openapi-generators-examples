import { os } from '@orpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Get a user',
    description: 'Retrieve details about the specified user.\n\nOAuth Scope: `users:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(v.object({ userId: v.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdRole = os
  .route({
    method: 'POST',
    path: '/users/{userId}/role',
    tags: ['Users'],
    summary: 'Update user role',
    description:
      "Update the role for the specified user.\n\nLearn more about [user roles](/docs/reference/user-roles).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot update their own user's role.\n",
    successDescription: 'Successful operation.',
  })
  .input(
    v.object({
      userId: v.string(),
      role: v.optional(
        v.pipe(
          v.picklist([
            'owner',
            'member',
            'admin',
            'it-admin',
            'network-admin',
            'billing-admin',
            'auditor',
          ]),
          v.description(
            'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
          ),
          v.metadata({ examples: ['member'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdApprove = os
  .route({
    method: 'POST',
    path: '/users/{userId}/approve',
    tags: ['Users'],
    summary: 'Approve a user',
    description:
      "Approve a pending user's access to the tailnet.\nThis is a no-op if user approval has not been enabled for the tailnet, or if the user is already approved.\n\nUser approval can be managed using the [tailnet settings endpoints](#tag/tailnetsettings).\n\nLearn more about [user approval](/docs/features/access-control/user-approval) and [enabling user approval for your network](/docs/features/access-control/user-approval#enable-user-approval-for-your-network).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot approve their own user.\n",
    successDescription: 'Successful operation.',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdSuspend = os
  .route({
    method: 'POST',
    path: '/users/{userId}/suspend',
    tags: ['Users'],
    summary: 'Suspend a user',
    description:
      'Suspends a user from their tailnet. Learn more about [suspending users](/docs/features/sharing/how-to/remove-team-members#suspending-users).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot suspend their own user.\n',
    successDescription: 'Successful operation.',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdRestore = os
  .route({
    method: 'POST',
    path: '/users/{userId}/restore',
    tags: ['Users'],
    summary: 'Restore a user',
    description:
      "Restores a suspended user's access to their tailnet. Learn more about [restoring users](/docs/features/sharing/how-to/remove-team-members#restoring-users).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot restore their own user.\n",
    successDescription: 'Successful operation.',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdDelete = os
  .route({
    method: 'POST',
    path: '/users/{userId}/delete',
    tags: ['Users'],
    summary: 'Delete a user',
    description:
      'Delete a user from their tailnet. Learn more about [deleting users](/docs/features/sharing/how-to/remove-team-members#deleting-users).\n\nOAuth Scope: `users`.\n\n> ⓘ User-based access tokens cannot delete their own user.\n',
    successDescription: 'Successful operation.',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
