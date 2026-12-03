import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['User'],
    summary: 'User Information',
    description: 'Provides information about the user that is currently signed in.',
    successDescription: 'User login information.',
  })
  .output(
    type({
      avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
      id: type('string.uuid').describe('The unique ID of the user.'),
      login: type('string').describe('The login information for the user on the VCS.'),
      name: type('string').describe('The name of the user.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeCollaborations = os
  .route({
    method: 'GET',
    path: '/me/collaborations',
    tags: ['User'],
    summary: 'Collaborations',
    description:
      "Provides the set of organizations of which a user is a member or a collaborator.\n\nThe set of organizations that a user can collaborate on is composed of:\n\n* Organizations that the current user belongs to across VCS types (e.g. BitBucket, GitHub)\n* The parent organization of repository that the user can collaborate on, but is not necessarily a member of\n* The organization of the current user's account",
    successDescription: 'Collaborations',
  })
  .output(
    type(
      type({
        id: type('string.uuid').describe('The UUID of the organization'),
        'vcs-type': type('string').describe('The VCS provider'),
        name: type('string').describe('The name of the organization'),
        avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
        slug: type('string').describe('The slug of the organization'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
