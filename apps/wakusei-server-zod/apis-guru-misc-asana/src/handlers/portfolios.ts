import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      workspace: z.string(),
      owner: z.string(),
    }),
  )
  .output(z.object({ data: z.array(PortfolioCompactSchema).exactOptional() }))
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: PortfolioRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: PortfolioResponseSchema.exactOptional() }))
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
    z.object({
      portfolio_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PortfolioResponseSchema.exactOptional() }))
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
    z.object({
      portfolio_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: PortfolioRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: PortfolioResponseSchema.exactOptional() }))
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
    z.object({
      portfolio_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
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
    z.object({
      portfolio_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: AddCustomFieldSettingRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: CustomFieldSettingResponseSchema.exactOptional() }))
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
    z.object({
      portfolio_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: PortfolioAddItemRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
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
    z.object({
      portfolio_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: AddMembersRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: PortfolioResponseSchema.exactOptional() }))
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
    z.object({
      portfolio_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(CustomFieldSettingResponseSchema).exactOptional() }))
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
    z.object({
      portfolio_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(ProjectCompactSchema).exactOptional() }))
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
    z.object({
      portfolio_gid: z.string(),
      user: z.string().exactOptional(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(PortfolioMembershipCompactSchema).exactOptional() }))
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
    z.object({
      portfolio_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      data: RemoveCustomFieldSettingRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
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
    z.object({
      portfolio_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: PortfolioRemoveItemRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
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
    z.object({
      portfolio_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: RemoveMembersRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: PortfolioResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
