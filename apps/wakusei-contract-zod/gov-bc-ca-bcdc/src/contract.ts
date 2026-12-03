import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getActionOrganizationActivityList: oc
    .route({
      method: 'GET',
      path: '/action/organization_activity_list',
      tags: ['action'],
      summary: 'Get the activity stream of an organization',
      description: "Return an organization's activity stream",
      successDescription: "List of an organization's activities",
    })
    .input(z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() })),
  getActionOrganizationActivityListHtml: oc
    .route({
      method: 'GET',
      path: '/action/organization_activity_list_html',
      tags: ['action'],
      summary: 'Get the activity stream of an organization, HTML format',
      description: "Return an organization's activity stream as HTML",
      successDescription: "List of an organization's activities in HTML",
    })
    .input(z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() })),
  getActionOrganizationAutocomplete: oc
    .route({
      method: 'GET',
      path: '/action/organization_autocomplete',
      tags: ['action'],
      summary: 'Get names of organizations that match a query string',
      description: 'Return a list of organization names that contain a string',
      successDescription: 'List of organizations',
    })
    .input(
      z.object({
        q: z.string().default('ministry').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
  getActionOrganizationFollowerCount: oc
    .route({
      method: 'GET',
      path: '/action/organization_follower_count',
      tags: ['action'],
      summary: 'Get number of followers of an organization',
      description: 'Return the number of followers of an organization',
      successDescription: 'Count of organization followers',
    })
    .input(z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() })),
  getActionOrganizationFollowerList: oc
    .route({
      method: 'GET',
      path: '/action/organization_follower_list',
      tags: ['action'],
      summary: 'Get users following an organization',
      description: 'Return a list of users that are following a given organization',
      successDescription: 'List of organization followers',
    })
    .input(z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() })),
  getActionOrganizationList: oc
    .route({
      method: 'GET',
      path: '/action/organization_list',
      tags: ['action'],
      summary: 'Get names of all organizations',
      description: 'Returns the names of all indexed organizations',
      successDescription: 'List of organizations',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
  getActionOrganizationListForUser: oc
    .route({
      method: 'GET',
      path: '/action/organization_list_for_user',
      tags: ['action'],
      summary: 'Get organizations that a user has a given permission for',
      description: 'Return the organizations that the user has a given permission for',
      successDescription: 'List of organizations for given permission',
    })
    .input(z.object({ permission: z.string().default('"edit_group"').exactOptional() })),
  getActionOrganizationRevisionList: oc
    .route({
      method: 'GET',
      path: '/action/organization_revision_list',
      tags: ['action'],
      summary: 'Get organization revisions',
      description: "Return an organization's revisions",
      successDescription: "List of an organization's revisions",
    })
    .input(z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() })),
  getActionOrganizationShow: oc
    .route({
      method: 'GET',
      path: '/action/organization_show',
      tags: ['action'],
      summary: 'Get details of a specific organization',
      description: 'Return the details of an organization',
      successDescription: 'List organization details',
    })
    .input(
      z.object({
        id: z.string().default('ministry-of-agriculture').exactOptional(),
        include_datasets: z.stringbool().default(true).exactOptional(),
      }),
    ),
  getActionPackageActivityList: oc
    .route({
      method: 'GET',
      path: '/action/package_activity_list',
      tags: ['action'],
      summary: 'Get the activity stream of a package (dataset)',
      description: "Returns a package's activity stream",
      successDescription: 'List of activities',
    })
    .input(
      z.object({
        id: z.string().default('grizzly-bear-population-units').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(31)
          .exactOptional(),
      }),
    ),
  getActionPackageActivityListHtml: oc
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
      z.object({
        id: z.string().default('grizzly-bear-population-units').exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(31)
          .exactOptional(),
      }),
    ),
  getActionPackageAutocomplete: oc
    .route({
      method: 'GET',
      path: '/action/package_autocomplete',
      tags: ['action'],
      summary: 'Find packages (datasets) matching a query',
      description: 'Return a list of datasets that match a string',
      successDescription: 'List of datasets that match a string',
    })
    .input(
      z.object({
        q: z.string().default('"Okanagan Lake"').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
  getActionPackageList: oc
    .route({
      method: 'GET',
      path: '/action/package_list',
      tags: ['action'],
      summary: 'Get a list of all packages (datasets)',
      description: 'Returns the names of all indexed packages (datasets)',
      successDescription: 'List of packages',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
  getActionPackageRelationshipsList: oc
    .route({
      method: 'GET',
      path: '/action/package_relationships_list',
      tags: ['action'],
      summary: 'Get package (dataset) relationships',
      description: "Return a dataset's relationships",
      successDescription: 'List of dataset relationships',
    })
    .input(
      z.object({
        id: z.string().default('grizzly-bear-population-units').exactOptional(),
        id2: z.string().default('important-fossil-areas').exactOptional(),
        rel: z.string().exactOptional(),
      }),
    ),
  getActionPackageRevisionList: oc
    .route({
      method: 'GET',
      path: '/action/package_revision_list',
      tags: ['action'],
      summary: 'Get list of revisions for a package (dataset)',
      description: "Return a dataset's revision as a list of dictionaries",
      successDescription: 'List of dataset revisions',
    })
    .input(z.object({ id: z.string().default('grizzly-bear-population-units').exactOptional() })),
  getActionPackageSearch: oc
    .route({
      method: 'GET',
      path: '/action/package_search',
      tags: ['action'],
      summary: 'Find packages (datasets) matching query terms',
      description: 'Searches for packages (datasets) matching the specified query terms',
      successDescription: 'List of packages',
    })
    .input(z.object({ q: z.string().default('"Okanagan Lake"').exactOptional() })),
  getActionPackageShow: oc
    .route({
      method: 'GET',
      path: '/action/package_show',
      tags: ['action'],
      summary: 'Get metadata about one specific package (dataset)',
      description:
        'Returns metadata about the package (dataset) corresponding to the specified unique name',
      successDescription: 'A package metadata object',
    })
    .input(z.object({ id: z.string().default('grizzly-bear-population-units').exactOptional() })),
  getActionRelatedList: oc
    .route({
      method: 'GET',
      path: '/action/related_list',
      tags: ['action'],
      summary: 'Gets items related to a package (dataset)',
      description: "Returns a dataset's related items.",
      successDescription: 'Search for related items',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        dataset: z.string().exactOptional(),
        type_filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        featured: z.string().exactOptional(),
      }),
    ),
  getActionResourceSearch: oc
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
      z.object({
        query: z.string().default('format:csv').exactOptional(),
        fields: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
  getActionResourceShow: oc
    .route({
      method: 'GET',
      path: '/action/resource_show',
      tags: ['action'],
      summary: 'Get metadata for a specific resource',
      description: 'Return the metadata of a resource',
      successDescription: 'Return metadata of a resource',
    })
    .input(
      z.object({
        id: z.string().default('e6c8bb1d-3726-418b-9b7e-1d97a9bbb817').exactOptional(),
        include_tracking: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getActionStatusShow: oc.route({
    method: 'GET',
    path: '/action/status_show',
    tags: ['action'],
    summary: 'Get the site status',
    description: 'Returns the site status',
    successDescription: 'Returns the site status, version, installed extensions',
  }),
  getActionTagList: oc
    .route({
      method: 'GET',
      path: '/action/tag_list',
      tags: ['action'],
      summary: 'Get a list of tags',
      description: 'Returns the names of all indexed tags',
      successDescription: 'List of tags',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
}
