import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActionFieldsSchema,
  ActionSchema,
  BoardFieldsSchema,
  BoardSchema,
  CardFieldsSchema,
  CardSchema,
  ListFieldsSchema,
  MemberFieldsSchema,
  MemberSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  TrelloIDSchema,
  TrelloListSchema,
} from '../components'

export const getActionsId = os
  .route({
    method: 'GET',
    path: '/actions/{id}',
    summary: 'Get an Action',
    description:
      'Get an Action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      display: z.stringbool().default(true).exactOptional(),
      entities: z.stringbool().default(false).exactOptional(),
      fields: z.string().default('all').exactOptional(),
      member: z.stringbool().default(true).exactOptional(),
      member_fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
      memberCreator: z.stringbool().default(true).exactOptional(),
      memberCreator_fields: z
        .string()
        .default('avatarHash,fullName,initials,username')
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putActionsId = os
  .route({
    method: 'PUT',
    path: '/actions/{id}',
    summary: 'Update an Action',
    description:
      'Update a specific Action. Only comment actions can be updated. Used to edit the content of a comment.\n',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, text: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteActionsId = os
  .route({
    method: 'DELETE',
    path: '/actions/{id}',
    summary: 'Delete an Action',
    description: 'Delete a specific action. Only comment actions can be deleted.\n',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdField = os
  .route({
    method: 'GET',
    path: '/actions/{id}/{field}',
    summary: 'Get a specific field on an Action',
    description:
      'Get a specific property of an action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, field: ActionFieldsSchema }))
  .output(ActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdBoard = os
  .route({
    method: 'GET',
    path: '/actions/{id}/board',
    summary: 'Get the Board for an Action',
    description: 'Get the Board for an Action',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, fields: BoardFieldsSchema.exactOptional() }))
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdCard = os
  .route({
    method: 'GET',
    path: '/actions/{id}/card',
    summary: 'Get the Card for an Action',
    description: 'Get the card for an action',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, fields: CardFieldsSchema.default('all').exactOptional() }))
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdList = os
  .route({
    method: 'GET',
    path: '/actions/{id}/list',
    summary: 'Get the List for an Action',
    description: 'Get the List for an Action',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, fields: ListFieldsSchema.default('all').exactOptional() }))
  .output(TrelloListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdMember = os
  .route({
    method: 'GET',
    path: '/actions/{id}/member',
    summary: 'Get the Member of an Action',
    description:
      'Gets the member of an action (not the creator)\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
    successDescription: 'Success',
  })
  .input(
    z.object({ id: TrelloIDSchema, fields: MemberFieldsSchema.default('all').exactOptional() }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdMemberCreator = os
  .route({
    method: 'GET',
    path: '/actions/{id}/memberCreator',
    summary: 'Get the Member Creator of an Action',
    description:
      'Get the Member who created the Action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
    successDescription: 'Success',
  })
  .input(
    z.object({ id: TrelloIDSchema, fields: MemberFieldsSchema.default('all').exactOptional() }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdOrganization = os
  .route({
    method: 'GET',
    path: '/actions/{id}/organization',
    summary: 'Get the Organization of an Action',
    description: 'Get the Organization of an Action',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      fields: OrganizationFieldsSchema.default('all').exactOptional(),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putActionsIdText = os
  .route({
    method: 'PUT',
    path: '/actions/{id}/text',
    summary: 'Update a Comment Action',
    description: 'Update a comment action\n',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionReactions = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/reactions',
    summary: "Get Action's Reactions",
    description: 'List reactions for an action',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idAction: TrelloIDSchema,
      member: z.stringbool().default(true).exactOptional(),
      emoji: z.stringbool().default(true).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionsIdActionReactions = os
  .route({
    method: 'POST',
    path: '/actions/{idAction}/reactions',
    summary: 'Create Reaction for Action',
    description: 'Adds a new reaction to an action\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idAction: TrelloIDSchema,
      shortName: z
        .string()
        .meta({ description: 'The primary `shortName` of the emoji to add. See [/emoji](#emoji)' })
        .exactOptional(),
      skinVariation: z
        .string()
        .meta({ description: 'The `skinVariation` of the emoji to add. See [/emoji](#emoji)' })
        .exactOptional(),
      native: z
        .string()
        .meta({ description: 'The emoji to add as a native unicode emoji. See [/emoji](#emoji)' })
        .exactOptional(),
      unified: z
        .string()
        .meta({ description: 'The `unified` value of the emoji to add. See [/emoji](#emoji)' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionReactionsId = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/reactions/{id}',
    summary: "Get Action's Reaction",
    description: 'Get information for a reaction',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idAction: TrelloIDSchema,
      id: TrelloIDSchema,
      member: z.stringbool().default(true).exactOptional(),
      emoji: z.stringbool().default(true).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteActionsIdActionReactionsId = os
  .route({
    method: 'DELETE',
    path: '/actions/{idAction}/reactions/{id}',
    summary: "Delete Action's Reaction",
    description: 'Deletes a reaction\n',
    successDescription: 'Success',
  })
  .input(z.object({ idAction: TrelloIDSchema, id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionReactionsSummary = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/reactionsSummary',
    summary: "List Action's summary of Reactions",
    description: 'List a summary of all reactions for an action',
    successDescription: 'Success',
  })
  .input(z.object({ idAction: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
