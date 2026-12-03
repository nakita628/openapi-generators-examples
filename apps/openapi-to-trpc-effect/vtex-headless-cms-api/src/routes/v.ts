import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const vRouter = t.router({
  getVCmsApiBuilderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ builderId: Schema.String.annotate({ jsonSchemaExamples: ['faststore'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                configurationSchemaSets: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      configurations: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({}).annotate({
                            description:
                              'Object with custom configurations of the Content Type tab.',
                          }),
                        ).annotate({
                          description:
                            'Custom configurations of the Content Type tab. Varies depending on the Content Type schema defined in the FastStore project.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of the Content Type tab.' }),
                      ),
                    }).annotate({
                      description: 'Object with data about a specific Content Type tab.',
                    }),
                  ).annotate({
                    description:
                      'Array with data of the `configurationSchemaSets` tabs specified in the FastStore project.',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Content Type identifier specified in the FastStore project.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Content Type name specified in the FastStore project.',
                  }),
                ),
              }).annotate({ description: 'Object with data of a specific Content Type.' }),
            ).annotate({ description: 'Array with data of each Content Type.' }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVCmsApiBuilderIdContentType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          builderId: Schema.String.annotate({ jsonSchemaExamples: ['faststore'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['plp'] }),
          versionId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'],
            }),
          ),
          releaseId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['6196c277c6dce15f9709a2a7'] }),
          ),
          'filters[{field}]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['published'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Document ID presented in the URL path of a CMS preview.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the page created via the CMS interface.',
                  }),
                ),
                parameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Object with the configuration values of a `configurationSchemaSets` tab. Varies depending on the Content Type schema defined in the FastStore project.',
                  }),
                ),
                sections: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      data: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description:
                            'Custom field values of the Section. Varies depending on the Section schema defined in the FastStore project.',
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Section ID.' }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Section name.' }),
                      ),
                    }).annotate({ description: 'Object with data about a specific section.' }),
                  ).annotate({ description: 'Sections that compose the page.' }),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Current status of the page.' }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the Content Type defined in the FastStore project.',
                  }),
                ),
                versionId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Version ID.' }),
                ),
                versionStatus: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Version status.' }),
                ),
              }).annotate({ description: 'Object with data from a specific page.' }),
            ).annotate({
              description: 'Array with data from all pages of the given Content Type.',
            }),
          ),
          hasNextPage: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if there are more items to fetch.' }),
          ),
          totalItems: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of results.',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVCmsApiBuilderIdContentTypeDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          builderId: Schema.String.annotate({ jsonSchemaExamples: ['faststore'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['plp'] }),
          'document-id': Schema.String.annotate({
            jsonSchemaExamples: ['5af643b5-9a6d-48f2-9b34-919dd762c908'],
          }),
          versionId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'],
            }),
          ),
          releaseId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['6196c277c6dce15f9709a2a7'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Document ID.' }),
          name: Schema.String.annotate({ description: 'Name of the page created in the CMS app.' }),
          sections: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                data: Schema.Struct({}).annotate({
                  description:
                    'Content of the Section. Varies depending on the Section schema defined in the FastStore project.',
                }),
                id: Schema.String.annotate({ description: 'Section ID.' }),
                name: Schema.String.annotate({ description: 'Section name.' }),
              }).annotate({ description: 'Object with data about a specific section.' }),
            ).annotate({ description: 'Sections that compose the page.' }),
          ),
          status: Schema.String.annotate({ description: 'Current status of the page.' }),
          type: Schema.String.annotate({
            description: 'Name of the Content Type defined in the FastStore project.',
          }),
          versionId: Schema.optionalKey(Schema.String.annotate({ description: 'Version ID.' })),
          versionStatus: Schema.optionalKey(
            Schema.String.annotate({ description: 'Version status' }),
          ),
        }).annotate({
          description: 'Object containing the data related to a specific page.',
          jsonSchemaExamples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
