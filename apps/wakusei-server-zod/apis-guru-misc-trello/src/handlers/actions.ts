import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionsIdAction = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}',
    tags: ['action'],
    summary: 'getActionsByIdAction()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idAction: z.string(),
      display: z.string().exactOptional(),
      entities: z.string().exactOptional(),
      fields: z.string().default('all').exactOptional(),
      member: z.string().exactOptional(),
      member_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      memberCreator: z.string().exactOptional(),
      memberCreator_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putActionsIdAction = os
  .route({
    method: 'PUT',
    path: '/actions/{idAction}',
    tags: ['action'],
    summary: 'updateActionsByIdAction()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idAction: z.string(),
      key: z.string(),
      token: z.string(),
      text: z
        .string()
        .meta({ description: 'a string with a length from 1 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteActionsIdAction = os
  .route({
    method: 'DELETE',
    path: '/actions/{idAction}',
    tags: ['action'],
    summary: 'deleteActionsByIdAction()',
    successDescription: 'Success',
  })
  .input(z.object({ idAction: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionBoard = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/board',
    tags: ['action'],
    summary: 'getActionsBoardByIdAction()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idAction: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionBoardField = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/board/{field}',
    tags: ['action'],
    summary: 'getActionsBoardByIdActionByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionCard = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/card',
    tags: ['action'],
    summary: 'getActionsCardByIdAction()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idAction: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionCardField = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/card/{field}',
    tags: ['action'],
    summary: 'getActionsCardByIdActionByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionDisplay = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/display',
    tags: ['action'],
    summary: 'getActionsDisplayByIdAction()',
    successDescription: 'Success',
  })
  .input(z.object({ idAction: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionEntities = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/entities',
    tags: ['action'],
    summary: 'getActionsEntitiesByIdAction()',
    successDescription: 'Success',
  })
  .input(z.object({ idAction: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionList = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/list',
    tags: ['action'],
    summary: 'getActionsListByIdAction()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idAction: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionListField = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/list/{field}',
    tags: ['action'],
    summary: 'getActionsListByIdActionByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionMember = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/member',
    tags: ['action'],
    summary: 'getActionsMemberByIdAction()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idAction: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionMemberField = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/member/{field}',
    tags: ['action'],
    summary: 'getActionsMemberByIdActionByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionMemberCreator = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/memberCreator',
    tags: ['action'],
    summary: 'getActionsMemberCreatorByIdAction()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idAction: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionMemberCreatorField = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/memberCreator/{field}',
    tags: ['action'],
    summary: 'getActionsMemberCreatorByIdActionByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionOrganization = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/organization',
    tags: ['action'],
    summary: 'getActionsOrganizationByIdAction()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idAction: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionOrganizationField = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/organization/{field}',
    tags: ['action'],
    summary: 'getActionsOrganizationByIdActionByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putActionsIdActionText = os
  .route({
    method: 'PUT',
    path: '/actions/{idAction}/text',
    tags: ['action'],
    summary: 'updateActionsTextByIdAction()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idAction: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 1 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionsIdActionField = os
  .route({
    method: 'GET',
    path: '/actions/{idAction}/{field}',
    tags: ['action'],
    summary: 'getActionsByIdActionByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
