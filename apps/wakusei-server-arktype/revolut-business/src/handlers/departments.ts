import { os } from '@orpc/server'
import { type } from 'arktype'
import { DepartmentSchema, PageTokenSchema } from '../components'

export const getDepartments = os
  .route({
    method: 'GET',
    path: '/departments',
    tags: ['Teams'],
    summary: 'Retrieve a list of departments',
    description:
      'Get a paginated list of all departments in your business.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Read | `departments:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'A paginated list of departments.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 500'),
      'page_token?': PageTokenSchema,
    }),
  )
  .output(
    type({
      departments: type(DepartmentSchema).array(),
      'next_page_token?': type('string').describe(
        'Token to fetch the next page.\n\nOmitted when there are no more results.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDepartments = os
  .route({
    method: 'POST',
    path: '/departments',
    tags: ['Teams'],
    summary: 'Create a department',
    description:
      'Create a new department in your business.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Write | `departments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 201,
    successDescription: 'Department created.',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the department.'),
    }),
  )
  .output(type({ id: type('string.uuid').describe('The ID of the created department.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDepartmentsDepartmentId = os
  .route({
    method: 'GET',
    path: '/departments/{department_id}',
    tags: ['Teams'],
    summary: 'Retrieve a department',
    description:
      'Get details of a specific department by its ID.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Read | `departments:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Information about the department.',
  })
  .input(type({ department_id: type('string.uuid') }))
  .output(DepartmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDepartmentsDepartmentId = os
  .route({
    method: 'DELETE',
    path: '/departments/{department_id}',
    tags: ['Teams'],
    summary: 'Delete a department',
    description:
      'Delete a specific department from your business.\n\n:::note\nDeleting a department does not delete the team members assigned to it.\nThe department assignment is simply removed from the team members.\n:::\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Write | `departments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 204,
    successDescription: 'Department was deleted.',
  })
  .input(type({ department_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDepartmentsDepartmentId = os
  .route({
    method: 'PATCH',
    path: '/departments/{department_id}',
    tags: ['Teams'],
    summary: 'Update a department',
    description:
      'Update the name of a specific department.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Write | `departments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 204,
    successDescription: 'Department was updated.',
  })
  .input(
    type({
      department_id: type('string.uuid'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The new name for the department.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
