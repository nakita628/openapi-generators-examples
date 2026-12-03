import { os } from '@orpc/server'
import * as v from 'valibot'

export const putAddon = os
  .route({
    method: 'PUT',
    path: '/addon',
    tags: ['Addon'],
    summary: 'Update an installed app',
    description:
      'Updates the application installation for the user.\n\nThis endpoint is intended to be used by Bitbucket Connect apps\nand only supports JWT authentication -- that is how Bitbucket\nidentifies the particular installation of the app. Developers\nwith applications registered in the "Develop Apps" section\nof Bitbucket need not use this endpoint as updates for those\napplications can be sent out via the UI of that section.\n\nPassing an empty body will update the installation using the\nexisting descriptor URL.\n\n```\n$ curl -X PUT https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>" \\\n  --header "Content-Type: application/json" \\\n  --data \'{}\'\n```\n\nThe new `descriptor` for the installation can be also provided\nin the body directly.\n\n```\n$ curl -X PUT https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>" \\\n  --header "Content-Type: application/json" \\\n  --data \'{"descriptor": $NEW_DESCRIPTOR}\'\n```\n\nIn both these modes the URL of the descriptor cannot be changed. To\nchange the descriptor location and upgrade an installation\nthe request must be made exclusively with a `descriptor_url`.\n\n ```\n$ curl -X PUT https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>" \\\n  --header "Content-Type: application/json" \\\n  --data \'{"descriptor_url": $NEW_URL}\'\n```\n\nThe `descriptor_url` must exactly match the marketplace registration\nthat Atlassian has for the application. Contact your Atlassian\ndeveloper advocate to update this registration. Once the registration\nhas been updated you may call this resource for each installation.\n\nNote that the scopes of the application cannot be increased\nin the new descriptor nor reduced to none.',
    successStatus: 204,
    successDescription:
      'Request has succeeded. The installation has been updated to the new descriptor.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAddon = os
  .route({
    method: 'DELETE',
    path: '/addon',
    tags: ['Addon'],
    summary: 'Delete an app',
    description:
      'Deletes the application for the user.\n\nThis endpoint is intended to be used by Bitbucket Connect apps\nand only supports JWT authentication -- that is how Bitbucket\nidentifies the particular installation of the app. Developers\nwith applications registered in the "Develop Apps" section\nof Bitbucket Marketplace need not use this endpoint as\nupdates for those applications can be sent out via the\nUI of that section.\n\n```\n$ curl -X DELETE https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>"\n```',
    successStatus: 204,
    successDescription: 'Request has succeeded. The application has been deleted for the user.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddonLinkers = os
  .route({
    method: 'GET',
    path: '/addon/linkers',
    tags: ['Addon'],
    summary: 'List linkers for an app',
    description:
      'Gets a list of all [linkers](/cloud/bitbucket/modules/linker/)\nfor the authenticated application.',
    successDescription: 'Successful.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddonLinkersLinkerKey = os
  .route({
    method: 'GET',
    path: '/addon/linkers/{linker_key}',
    tags: ['Addon'],
    summary: 'Get a linker for an app',
    description:
      'Gets a [linker](/cloud/bitbucket/modules/linker/) specified by `linker_key`\nfor the authenticated application.',
    successDescription: 'Successful.',
  })
  .input(v.object({ linker_key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddonLinkersLinkerKeyValues = os
  .route({
    method: 'GET',
    path: '/addon/linkers/{linker_key}/values',
    tags: ['Addon'],
    summary: 'List linker values for a linker',
    description:
      'Gets a list of all [linker](/cloud/bitbucket/modules/linker/) values for the\nspecified linker of the authenticated application.\n\nA linker value lets applications supply values to modify its regular expression.\n\nThe base regular expression must use a Bitbucket-specific match group `(?K)`\nwhich will be translated to `([\\w\\-]+)`. A value must match this pattern.\n\n[Read more about linker values](/cloud/bitbucket/modules/linker/#usingthebitbucketapitosupplyvalues)',
    successDescription: 'Successful.',
  })
  .input(v.object({ linker_key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAddonLinkersLinkerKeyValues = os
  .route({
    method: 'POST',
    path: '/addon/linkers/{linker_key}/values',
    tags: ['Addon'],
    summary: 'Create a linker value',
    description:
      'Creates a [linker](/cloud/bitbucket/modules/linker/) value for the specified\nlinker of authenticated application.\n\nA linker value lets applications supply values to modify its regular expression.\n\nThe base regular expression must use a Bitbucket-specific match group `(?K)`\nwhich will be translated to `([\\w\\-]+)`. A value must match this pattern.\n\n[Read more about linker values](/cloud/bitbucket/modules/linker/#usingthebitbucketapitosupplyvalues)',
    successStatus: 201,
    successDescription: 'Successfully created the linker value.',
  })
  .input(v.object({ linker_key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAddonLinkersLinkerKeyValues = os
  .route({
    method: 'PUT',
    path: '/addon/linkers/{linker_key}/values',
    tags: ['Addon'],
    summary: 'Update a linker value',
    description:
      'Bulk update [linker](/cloud/bitbucket/modules/linker/) values for the specified\nlinker of the authenticated application.\n\nA linker value lets applications supply values to modify its regular expression.\n\nThe base regular expression must use a Bitbucket-specific match group `(?K)`\nwhich will be translated to `([\\w\\-]+)`. A value must match this pattern.\n\n[Read more about linker values](/cloud/bitbucket/modules/linker/#usingthebitbucketapitosupplyvalues)',
    successStatus: 204,
    successDescription: 'Successfully updated the linker values.',
  })
  .input(v.object({ linker_key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAddonLinkersLinkerKeyValues = os
  .route({
    method: 'DELETE',
    path: '/addon/linkers/{linker_key}/values',
    tags: ['Addon'],
    summary: 'Delete all linker values',
    description:
      'Delete all [linker](/cloud/bitbucket/modules/linker/) values for the\nspecified linker of the authenticated application.',
    successStatus: 204,
    successDescription: 'Successfully deleted the linker values.',
  })
  .input(v.object({ linker_key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddonLinkersLinkerKeyValuesValueId = os
  .route({
    method: 'GET',
    path: '/addon/linkers/{linker_key}/values/{value_id}',
    tags: ['Addon'],
    summary: 'Get a linker value',
    description:
      'Get a single [linker](/cloud/bitbucket/modules/linker/) value\nof the authenticated application.',
    successDescription: 'Successful.',
  })
  .input(
    v.object({
      linker_key: v.string(),
      value_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAddonLinkersLinkerKeyValuesValueId = os
  .route({
    method: 'DELETE',
    path: '/addon/linkers/{linker_key}/values/{value_id}',
    tags: ['Addon'],
    summary: 'Delete a linker value',
    description:
      'Delete a single [linker](/cloud/bitbucket/modules/linker/) value\nof the authenticated application.',
    successStatus: 204,
    successDescription: 'Successfully deleted the linker value.',
  })
  .input(
    v.object({
      linker_key: v.string(),
      value_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
