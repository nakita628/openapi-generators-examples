import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getVCmsApiBuilderId: oc
    .route({
      method: 'GET',
      path: '/_v/cms/api/{builderId}/',
      tags: ['Pages'],
      summary: 'Get all Content Types',
      description: 'Gets data from all Content Types.',
    })
    .input(z.object({ builderId: z.string().meta({ examples: ['faststore'] }) }))
    .output(
      z
        .object({
          contentTypes: z
            .array(
              z
                .object({
                  configurationSchemaSets: z
                    .array(
                      z
                        .object({
                          configurations: z
                            .array(
                              z
                                .object({})
                                .meta({
                                  description:
                                    'Object with custom configurations of the Content Type tab.',
                                }),
                            )
                            .meta({
                              description:
                                'Custom configurations of the Content Type tab. Varies depending on the Content Type schema defined in the FastStore project.',
                            })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Name of the Content Type tab.' })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Object with data about a specific Content Type tab.',
                        }),
                    )
                    .meta({
                      description:
                        'Array with data of the `configurationSchemaSets` tabs specified in the FastStore project.',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description: 'Content Type identifier specified in the FastStore project.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Content Type name specified in the FastStore project.' })
                    .exactOptional(),
                })
                .meta({ description: 'Object with data of a specific Content Type.' }),
            )
            .meta({ description: 'Array with data of each Content Type.' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
  getVCmsApiBuilderIdContentType: oc
    .route({
      method: 'GET',
      path: '/_v/cms/api/{builderId}/{content-type}',
      tags: ['Pages'],
      summary: 'Get all CMS pages by Content Type',
      description: 'Gets data from all pages of a given Content Type.',
    })
    .input(
      z.object({
        builderId: z.string().meta({ examples: ['faststore'] }),
        'content-type': z.string().meta({ examples: ['plp'] }),
        versionId: z
          .string()
          .meta({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] })
          .exactOptional(),
        releaseId: z
          .string()
          .meta({ examples: ['6196c277c6dce15f9709a2a7'] })
          .exactOptional(),
        'filters[{field}]': z
          .string()
          .meta({ examples: ['published'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(
              z
                .object({
                  id: z
                    .string()
                    .meta({
                      description: 'Document ID presented in the URL path of a CMS preview.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Name of the page created via the CMS interface.' })
                    .exactOptional(),
                  parameters: z
                    .object({})
                    .meta({
                      description:
                        'Object with the configuration values of a `configurationSchemaSets` tab. Varies depending on the Content Type schema defined in the FastStore project.',
                    })
                    .exactOptional(),
                  sections: z
                    .array(
                      z
                        .object({
                          data: z
                            .object({})
                            .meta({
                              description:
                                'Custom field values of the Section. Varies depending on the Section schema defined in the FastStore project.',
                            })
                            .exactOptional(),
                          id: z.string().meta({ description: 'Section ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Section name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with data about a specific section.' }),
                    )
                    .meta({ description: 'Sections that compose the page.' })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ description: 'Current status of the page.' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description: 'Name of the Content Type defined in the FastStore project.',
                    })
                    .exactOptional(),
                  versionId: z.string().meta({ description: 'Version ID.' }).exactOptional(),
                  versionStatus: z
                    .string()
                    .meta({ description: 'Version status.' })
                    .exactOptional(),
                })
                .meta({ description: 'Object with data from a specific page.' }),
            )
            .meta({ description: 'Array with data from all pages of the given Content Type.' })
            .exactOptional(),
          hasNextPage: z
            .boolean()
            .meta({ description: 'Indicates if there are more items to fetch.' })
            .exactOptional(),
          totalItems: z.int().meta({ description: 'Total number of results.' }).exactOptional(),
        })
        .meta({ description: '' }),
    ),
  getVCmsApiBuilderIdContentTypeDocumentId: oc
    .route({
      method: 'GET',
      path: '/_v/cms/api/{builderId}/{content-type}/{document-id}/',
      tags: ['Pages'],
      summary: 'Get CMS page',
      description: 'Gets all data from a given page.',
    })
    .input(
      z.object({
        builderId: z.string().meta({ examples: ['faststore'] }),
        'content-type': z.string().meta({ examples: ['plp'] }),
        'document-id': z.string().meta({ examples: ['5af643b5-9a6d-48f2-9b34-919dd762c908'] }),
        versionId: z
          .string()
          .meta({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] })
          .exactOptional(),
        releaseId: z
          .string()
          .meta({ examples: ['6196c277c6dce15f9709a2a7'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          id: z.string().meta({ description: 'Document ID.' }),
          name: z.string().meta({ description: 'Name of the page created in the CMS app.' }),
          sections: z
            .array(
              z
                .object({
                  data: z
                    .object({})
                    .meta({
                      description:
                        'Content of the Section. Varies depending on the Section schema defined in the FastStore project.',
                    }),
                  id: z.string().meta({ description: 'Section ID.' }),
                  name: z.string().meta({ description: 'Section name.' }),
                })
                .meta({ description: 'Object with data about a specific section.' }),
            )
            .meta({ description: 'Sections that compose the page.' })
            .exactOptional(),
          status: z.string().meta({ description: 'Current status of the page.' }),
          type: z
            .string()
            .meta({ description: 'Name of the Content Type defined in the FastStore project.' }),
          versionId: z.string().meta({ description: 'Version ID.' }).exactOptional(),
          versionStatus: z.string().meta({ description: 'Version status' }).exactOptional(),
        })
        .meta({
          description: 'Object containing the data related to a specific page.',
          examples: [
            {
              id: 'ad2fd81d-a53c-4281-8d01-a4fc2f274db3',
              name: 'Home',
              sections: [
                {
                  data: {
                    actionLink: 'link.url.com',
                    dismissible: true,
                    icon: 'Bell',
                    linkText: 'alert link',
                    text: 'alert text',
                  },
                  id: '1651804180614',
                  name: 'Alert',
                },
                {
                  data: {
                    imageAlt: 'hero image',
                    imageSrc:
                      'https://storeframework.vtexassets.com/assets/vtex.file-manager-graphql/images/299f7d32-bb6a-40fd-82a0-4af5573ba572___17239443c00c1e894cff10ca05018058.jpg',
                    link: '/office',
                    linkText: 'See all',
                    subtitle:
                      'At FastStore you can shop the best tech of 2022. Enjoy and get 10% off on your first purchase.',
                    title: 'New Products Available',
                  },
                  id: '1647286556072',
                  name: 'Hero',
                },
                {
                  data: {
                    after: '0',
                    first: 5,
                    selectedFacets: [{ key: 'productClusterIds', value: '140' }],
                    sort: 'score_desc',
                    title: 'Most Wanted!',
                  },
                  id: '1649293076336',
                  name: 'ProductShelf',
                },
                {
                  data: {
                    after: '0',
                    first: 3,
                    selectedFacets: [{ key: 'productClusterIds', value: '141' }],
                    sort: 'score_desc',
                    title: 'Just Arrived',
                  },
                  id: '1649293548351',
                  name: 'ProductTiles',
                },
                {
                  data: {
                    actionLabel: 'See all',
                    actionPath: '/office',
                    caption: 'Enjoy and get 10% off on your first purchase!!',
                    title: 'Receive our news and promotions in advance.',
                  },
                  id: '1647286735093',
                  name: 'BannerText',
                },
                {
                  data: {
                    after: '0',
                    first: 5,
                    selectedFacets: [{ key: 'productClusterIds', value: '142' }],
                    sort: 'score_desc',
                    title: 'Deals & Promotions',
                  },
                  id: '1649293131632',
                  name: 'ProductShelf',
                },
              ],
              status: 'published',
              type: 'home',
              versionId: 'e3867e2c-7082-4fe6-83ed-c473242b6970',
              versionStatus: 'publishing',
            },
          ],
        }),
    ),
}
