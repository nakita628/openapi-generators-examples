import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionOrganizationActivityList = os
  .route({
    method: 'GET',
    path: '/action/organization_activity_list',
    tags: ['action'],
    summary: 'Get the activity stream of an organization',
    description: "Return an organization's activity stream",
    successDescription: "List of an organization's activities",
  })
  .input(v.object({ id: v.optional(v.optional(v.string(), 'ministry-of-agriculture')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionOrganizationActivityListHtml = os
  .route({
    method: 'GET',
    path: '/action/organization_activity_list_html',
    tags: ['action'],
    summary: 'Get the activity stream of an organization, HTML format',
    description: "Return an organization's activity stream as HTML",
    successDescription: "List of an organization's activities in HTML",
  })
  .input(v.object({ id: v.optional(v.optional(v.string(), 'ministry-of-agriculture')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionOrganizationAutocomplete = os
  .route({
    method: 'GET',
    path: '/action/organization_autocomplete',
    tags: ['action'],
    summary: 'Get names of organizations that match a query string',
    description: 'Return a list of organization names that contain a string',
    successDescription: 'List of organizations',
  })
  .input(
    v.object({
      q: v.optional(v.optional(v.string(), 'ministry')),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionOrganizationFollowerCount = os
  .route({
    method: 'GET',
    path: '/action/organization_follower_count',
    tags: ['action'],
    summary: 'Get number of followers of an organization',
    description: 'Return the number of followers of an organization',
    successDescription: 'Count of organization followers',
  })
  .input(v.object({ id: v.optional(v.optional(v.string(), 'ministry-of-agriculture')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionOrganizationFollowerList = os
  .route({
    method: 'GET',
    path: '/action/organization_follower_list',
    tags: ['action'],
    summary: 'Get users following an organization',
    description: 'Return a list of users that are following a given organization',
    successDescription: 'List of organization followers',
  })
  .input(v.object({ id: v.optional(v.optional(v.string(), 'ministry-of-agriculture')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionOrganizationList = os
  .route({
    method: 'GET',
    path: '/action/organization_list',
    tags: ['action'],
    summary: 'Get names of all organizations',
    description: 'Returns the names of all indexed organizations',
    successDescription: 'List of organizations',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionOrganizationListForUser = os
  .route({
    method: 'GET',
    path: '/action/organization_list_for_user',
    tags: ['action'],
    summary: 'Get organizations that a user has a given permission for',
    description: 'Return the organizations that the user has a given permission for',
    successDescription: 'List of organizations for given permission',
  })
  .input(v.object({ permission: v.optional(v.optional(v.string(), '"edit_group"')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionOrganizationRevisionList = os
  .route({
    method: 'GET',
    path: '/action/organization_revision_list',
    tags: ['action'],
    summary: 'Get organization revisions',
    description: "Return an organization's revisions",
    successDescription: "List of an organization's revisions",
  })
  .input(v.object({ id: v.optional(v.optional(v.string(), 'ministry-of-agriculture')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionOrganizationShow = os
  .route({
    method: 'GET',
    path: '/action/organization_show',
    tags: ['action'],
    summary: 'Get details of a specific organization',
    description: 'Return the details of an organization',
    successDescription: 'List organization details',
  })
  .input(
    v.object({
      id: v.optional(v.optional(v.string(), 'ministry-of-agriculture')),
      include_datasets: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionPackageActivityList = os
  .route({
    method: 'GET',
    path: '/action/package_activity_list',
    tags: ['action'],
    summary: 'Get the activity stream of a package (dataset)',
    description: "Returns a package's activity stream",
    successDescription: 'List of activities',
  })
  .input(
    v.object({
      id: v.optional(v.optional(v.string(), 'grizzly-bear-population-units')),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '31',
          ),
          v.metadata({ default: 31 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionPackageActivityListHtml = os
  .route({
    method: 'GET',
    path: '/action/package_activity_list_html',
    tags: ['action'],
    summary: 'Get the activity stream of a package (dataset), HTML format',
    description:
      "The activity stream is rendered as a snippet of HTML meant to be included in an HTML pag, i.e it doesn't have any header or footer.",
    successDescription: 'List of activities rendered as HTML snippet',
  })
  .input(
    v.object({
      id: v.optional(v.optional(v.string(), 'grizzly-bear-population-units')),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '31',
          ),
          v.metadata({ default: 31 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionPackageAutocomplete = os
  .route({
    method: 'GET',
    path: '/action/package_autocomplete',
    tags: ['action'],
    summary: 'Find packages (datasets) matching a query',
    description: 'Return a list of datasets that match a string',
    successDescription: 'List of datasets that match a string',
  })
  .input(
    v.object({
      q: v.optional(v.optional(v.string(), '"Okanagan Lake"')),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionPackageList = os
  .route({
    method: 'GET',
    path: '/action/package_list',
    tags: ['action'],
    summary: 'Get a list of all packages (datasets)',
    description: 'Returns the names of all indexed packages (datasets)',
    successDescription: 'List of packages',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionPackageRelationshipsList = os
  .route({
    method: 'GET',
    path: '/action/package_relationships_list',
    tags: ['action'],
    summary: 'Get package (dataset) relationships',
    description: "Return a dataset's relationships",
    successDescription: 'List of dataset relationships',
  })
  .input(
    v.object({
      id: v.optional(v.optional(v.string(), 'grizzly-bear-population-units')),
      id2: v.optional(v.optional(v.string(), 'important-fossil-areas')),
      rel: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionPackageRevisionList = os
  .route({
    method: 'GET',
    path: '/action/package_revision_list',
    tags: ['action'],
    summary: 'Get list of revisions for a package (dataset)',
    description: "Return a dataset's revision as a list of dictionaries",
    successDescription: 'List of dataset revisions',
  })
  .input(v.object({ id: v.optional(v.optional(v.string(), 'grizzly-bear-population-units')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionPackageSearch = os
  .route({
    method: 'GET',
    path: '/action/package_search',
    tags: ['action'],
    summary: 'Find packages (datasets) matching query terms',
    description: 'Searches for packages (datasets) matching the specified query terms',
    successDescription: 'List of packages',
  })
  .input(v.object({ q: v.optional(v.optional(v.string(), '"Okanagan Lake"')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionPackageShow = os
  .route({
    method: 'GET',
    path: '/action/package_show',
    tags: ['action'],
    summary: 'Get metadata about one specific package (dataset)',
    description:
      'Returns metadata about the package (dataset) corresponding to the specified unique name',
    successDescription: 'A package metadata object',
  })
  .input(v.object({ id: v.optional(v.optional(v.string(), 'grizzly-bear-population-units')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionRelatedList = os
  .route({
    method: 'GET',
    path: '/action/related_list',
    tags: ['action'],
    summary: 'Gets items related to a package (dataset)',
    description: "Returns a dataset's related items.",
    successDescription: 'Search for related items',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      dataset: v.optional(v.string()),
      type_filter: v.optional(v.string()),
      sort: v.optional(v.string()),
      featured: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionResourceSearch = os
  .route({
    method: 'GET',
    path: '/action/resource_search',
    tags: ['action'],
    summary: 'Find resources',
    description:
      'Returns a dictionary with two fields ``count`` and ``results``.             The ``count`` field contains the total number of Resources                found without the limit or query parameters having an effect.             The ``results`` field is a list of dictized Resource objects.             The query parameter is a required field. It is a string in                the form ``{field}:{term}`` or a list of strings, each of the             same form. Within each string, ``{field}`` is a field or extra             field on the Resource domain object.',
    successDescription: 'Search for resources',
  })
  .input(
    v.object({
      query: v.optional(v.optional(v.string(), 'format:csv')),
      fields: v.optional(v.string()),
      order_by: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionResourceShow = os
  .route({
    method: 'GET',
    path: '/action/resource_show',
    tags: ['action'],
    summary: 'Get metadata for a specific resource',
    description: 'Return the metadata of a resource',
    successDescription: 'Return metadata of a resource',
  })
  .input(
    v.object({
      id: v.optional(v.optional(v.string(), 'e6c8bb1d-3726-418b-9b7e-1d97a9bbb817')),
      include_tracking: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionStatusShow = os
  .route({
    method: 'GET',
    path: '/action/status_show',
    tags: ['action'],
    summary: 'Get the site status',
    description: 'Returns the site status',
    successDescription: 'Returns the site status, version, installed extensions',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionTagList = os
  .route({
    method: 'GET',
    path: '/action/tag_list',
    tags: ['action'],
    summary: 'Get a list of tags',
    description: 'Returns the names of all indexed tags',
    successDescription: 'List of tags',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
