import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddCustomFieldSettingRequestSchema,
  AddMembersRequestSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  PortfolioAddItemRequestSchema,
  PortfolioCompactSchema,
  PortfolioMembershipCompactSchema,
  PortfolioRemoveItemRequestSchema,
  PortfolioRequestSchema,
  PortfolioResponseSchema,
  ProjectCompactSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveMembersRequestSchema,
} from '../components'

export const getPortfolios = os
  .route({
    method: 'GET',
    path: '/portfolios',
    tags: ['Portfolios'],
    summary: 'Get multiple portfolios',
    description:
      'Returns a list of the portfolios in compact representation that are owned by the current API user.',
    successDescription: 'Successfully retrieved portfolios.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
      workspace: v.string(),
      owner: v.string(),
    }),
  )
  .output(v.partial(v.object({ data: v.array(PortfolioCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolios = os
  .route({
    method: 'POST',
    path: '/portfolios',
    tags: ['Portfolios'],
    summary: 'Create a portfolio',
    description:
      'Creates a new portfolio in the given workspace with the supplied name.\n\nNote that portfolios created in the Asana UI may have some state\n(like the “Priority” custom field) which is automatically added\nto the portfolio when it is created. Portfolios created via our\nAPI will *not* be created with the same initial state to allow\nintegrations to create their own starting state on a portfolio.',
    successStatus: 201,
    successDescription: 'Successfully created portfolio.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      data: v.optional(PortfolioRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: PortfolioResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortfoliosPortfolioGid = os
  .route({
    method: 'GET',
    path: '/portfolios/{portfolio_gid}',
    tags: ['Portfolios'],
    summary: 'Get a portfolio',
    description: 'Returns the complete portfolio record for a single portfolio.',
    successDescription: 'Successfully retrieved the requested portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PortfolioResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPortfoliosPortfolioGid = os
  .route({
    method: 'PUT',
    path: '/portfolios/{portfolio_gid}',
    tags: ['Portfolios'],
    summary: 'Update a portfolio',
    description:
      'An existing portfolio can be updated by making a PUT request on the URL for\nthat portfolio. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated portfolio record.',
    successDescription: 'Successfully updated the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      data: v.optional(PortfolioRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: PortfolioResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePortfoliosPortfolioGid = os
  .route({
    method: 'DELETE',
    path: '/portfolios/{portfolio_gid}',
    tags: ['Portfolios'],
    summary: 'Delete a portfolio',
    description:
      'An existing portfolio can be deleted by making a DELETE request on\nthe URL for that portfolio.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfoliosPortfolioGidAddCustomFieldSetting = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/addCustomFieldSetting',
    tags: ['Portfolios'],
    summary: 'Add a custom field to a portfolio',
    description:
      'Custom fields are associated with portfolios by way of custom field settings.  This method creates a setting for the portfolio.',
    successDescription: 'Successfully added the custom field to the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      data: v.optional(AddCustomFieldSettingRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CustomFieldSettingResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfoliosPortfolioGidAddItem = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/addItem',
    tags: ['Portfolios'],
    summary: 'Add a portfolio item',
    description: 'Add an item to a portfolio.\nReturns an empty data block.',
    successDescription: 'Successfully added the item to the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      data: v.optional(PortfolioAddItemRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfoliosPortfolioGidAddMembers = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/addMembers',
    tags: ['Portfolios'],
    summary: 'Add users to a portfolio',
    description:
      'Adds the specified list of users as members of the portfolio.\nReturns the updated portfolio record.',
    successDescription: 'Successfully added members to the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      data: v.optional(AddMembersRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: PortfolioResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortfoliosPortfolioGidCustomFieldSettings = os
  .route({
    method: 'GET',
    path: '/portfolios/{portfolio_gid}/custom_field_settings',
    tags: ['Custom field settings'],
    summary: "Get a portfolio's custom fields",
    description:
      'Returns a list of all of the custom fields settings on a portfolio, in compact form.',
    successDescription: 'Successfully retrieved custom field settings objects for a portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(CustomFieldSettingResponseSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortfoliosPortfolioGidItems = os
  .route({
    method: 'GET',
    path: '/portfolios/{portfolio_gid}/items',
    tags: ['Portfolios'],
    summary: 'Get portfolio items',
    description: 'Get a list of the items in compact form in a portfolio.',
    successDescription: "Successfully retrieved the requested portfolio's items.",
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(ProjectCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortfoliosPortfolioGidPortfolioMemberships = os
  .route({
    method: 'GET',
    path: '/portfolios/{portfolio_gid}/portfolio_memberships',
    tags: ['Portfolio memberships'],
    summary: 'Get memberships from a portfolio',
    description: 'Returns the compact portfolio membership records for the portfolio.',
    successDescription: "Successfully retrieved the requested portfolio's memberships.",
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      user: v.optional(v.string()),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(PortfolioMembershipCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfoliosPortfolioGidRemoveCustomFieldSetting = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/removeCustomFieldSetting',
    tags: ['Portfolios'],
    summary: 'Remove a custom field from a portfolio',
    description: 'Removes a custom field setting from a portfolio.',
    successDescription: 'Successfully removed the custom field from the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      data: v.optional(RemoveCustomFieldSettingRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfoliosPortfolioGidRemoveItem = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/removeItem',
    tags: ['Portfolios'],
    summary: 'Remove a portfolio item',
    description: 'Remove an item from a portfolio.\nReturns an empty data block.',
    successDescription: 'Successfully removed the item from the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      data: v.optional(PortfolioRemoveItemRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfoliosPortfolioGidRemoveMembers = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/removeMembers',
    tags: ['Portfolios'],
    summary: 'Remove users from a portfolio',
    description:
      'Removes the specified list of users from members of the portfolio.\nReturns the updated portfolio record.',
    successDescription: 'Successfully removed the members from the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      data: v.optional(RemoveMembersRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: PortfolioResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
