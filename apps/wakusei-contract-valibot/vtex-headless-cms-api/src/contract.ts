import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getVCmsApiBuilderId: oc
    .route({
      method: 'GET',
      path: '/_v/cms/api/{builderId}/',
      tags: ['Pages'],
      summary: 'Get all Content Types',
      description: 'Gets data from all Content Types.',
    })
    .input(v.object({ builderId: v.pipe(v.string(), v.metadata({ examples: ['faststore'] })) }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            contentTypes: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      configurationSchemaSets: v.pipe(
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                configurations: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({}),
                                      v.description(
                                        'Object with custom configurations of the Content Type tab.',
                                      ),
                                    ),
                                  ),
                                  v.description(
                                    'Custom configurations of the Content Type tab. Varies depending on the Content Type schema defined in the FastStore project.',
                                  ),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description('Name of the Content Type tab.'),
                                ),
                              }),
                            ),
                            v.description('Object with data about a specific Content Type tab.'),
                          ),
                        ),
                        v.description(
                          'Array with data of the `configurationSchemaSets` tabs specified in the FastStore project.',
                        ),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Content Type identifier specified in the FastStore project.',
                        ),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Content Type name specified in the FastStore project.'),
                      ),
                    }),
                  ),
                  v.description('Object with data of a specific Content Type.'),
                ),
              ),
              v.description('Array with data of each Content Type.'),
            ),
          }),
        ),
        v.description(''),
      ),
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
      v.object({
        builderId: v.pipe(v.string(), v.metadata({ examples: ['faststore'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['plp'] })),
        versionId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] })),
        ),
        releaseId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['6196c277c6dce15f9709a2a7'] })),
        ),
        'filters[{field}]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['published'] }))),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('Document ID presented in the URL path of a CMS preview.'),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the page created via the CMS interface.'),
                      ),
                      parameters: v.pipe(
                        v.object({}),
                        v.description(
                          'Object with the configuration values of a `configurationSchemaSets` tab. Varies depending on the Content Type schema defined in the FastStore project.',
                        ),
                      ),
                      sections: v.pipe(
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                data: v.pipe(
                                  v.object({}),
                                  v.description(
                                    'Custom field values of the Section. Varies depending on the Section schema defined in the FastStore project.',
                                  ),
                                ),
                                id: v.pipe(v.string(), v.description('Section ID.')),
                                name: v.pipe(v.string(), v.description('Section name.')),
                              }),
                            ),
                            v.description('Object with data about a specific section.'),
                          ),
                        ),
                        v.description('Sections that compose the page.'),
                      ),
                      status: v.pipe(v.string(), v.description('Current status of the page.')),
                      type: v.pipe(
                        v.string(),
                        v.description('Name of the Content Type defined in the FastStore project.'),
                      ),
                      versionId: v.pipe(v.string(), v.description('Version ID.')),
                      versionStatus: v.pipe(v.string(), v.description('Version status.')),
                    }),
                  ),
                  v.description('Object with data from a specific page.'),
                ),
              ),
              v.description('Array with data from all pages of the given Content Type.'),
            ),
            hasNextPage: v.pipe(
              v.boolean(),
              v.description('Indicates if there are more items to fetch.'),
            ),
            totalItems: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total number of results.'),
            ),
          }),
        ),
        v.description(''),
      ),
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
      v.object({
        builderId: v.pipe(v.string(), v.metadata({ examples: ['faststore'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['plp'] })),
        'document-id': v.pipe(
          v.string(),
          v.metadata({ examples: ['5af643b5-9a6d-48f2-9b34-919dd762c908'] }),
        ),
        versionId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'] })),
        ),
        releaseId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['6196c277c6dce15f9709a2a7'] })),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('Document ID.')),
          name: v.pipe(v.string(), v.description('Name of the page created in the CMS app.')),
          sections: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    data: v.pipe(
                      v.object({}),
                      v.description(
                        'Content of the Section. Varies depending on the Section schema defined in the FastStore project.',
                      ),
                    ),
                    id: v.pipe(v.string(), v.description('Section ID.')),
                    name: v.pipe(v.string(), v.description('Section name.')),
                  }),
                  v.description('Object with data about a specific section.'),
                ),
              ),
              v.description('Sections that compose the page.'),
            ),
          ),
          status: v.pipe(v.string(), v.description('Current status of the page.')),
          type: v.pipe(
            v.string(),
            v.description('Name of the Content Type defined in the FastStore project.'),
          ),
          versionId: v.optional(v.pipe(v.string(), v.description('Version ID.'))),
          versionStatus: v.optional(v.pipe(v.string(), v.description('Version status'))),
        }),
        v.description('Object containing the data related to a specific page.'),
        v.metadata({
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
    ),
}
