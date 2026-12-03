import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
      workspace: type('string'),
      owner: type('string'),
    }),
  )
  .output(type({ 'data?': type(PortfolioCompactSchema).array() }))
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
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': PortfolioRequestSchema,
    }),
  )
  .output(type({ 'data?': PortfolioResponseSchema }))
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
    type({
      portfolio_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': PortfolioResponseSchema }))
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
    type({
      portfolio_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': PortfolioRequestSchema,
    }),
  )
  .output(type({ 'data?': PortfolioResponseSchema }))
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
    type({
      portfolio_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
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
    type({
      portfolio_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'data?': AddCustomFieldSettingRequestSchema,
    }),
  )
  .output(type({ 'data?': CustomFieldSettingResponseSchema }))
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
    type({
      portfolio_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': PortfolioAddItemRequestSchema,
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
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
    type({
      portfolio_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': AddMembersRequestSchema,
    }),
  )
  .output(type({ 'data?': PortfolioResponseSchema }))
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
    type({
      portfolio_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(CustomFieldSettingResponseSchema).array() }))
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
    type({
      portfolio_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(ProjectCompactSchema).array() }))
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
    type({
      portfolio_gid: type('string'),
      'user?': type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(PortfolioMembershipCompactSchema).array() }))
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
    type({
      portfolio_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'data?': RemoveCustomFieldSettingRequestSchema,
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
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
    type({
      portfolio_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': PortfolioRemoveItemRequestSchema,
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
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
    type({
      portfolio_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': RemoveMembersRequestSchema,
    }),
  )
  .output(type({ 'data?': PortfolioResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
