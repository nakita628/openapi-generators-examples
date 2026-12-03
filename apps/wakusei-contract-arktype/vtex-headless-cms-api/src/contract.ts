import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getVCmsApiBuilderId: oc
    .route({
      method: 'GET',
      path: '/_v/cms/api/{builderId}/',
      tags: ['Pages'],
      summary: 'Get all Content Types',
      description: 'Gets data from all Content Types.',
    })
    .input(type({ builderId: type('string') }))
    .output(
      type({
        'contentTypes?': type(
          type({
            'configurationSchemaSets?': type(
              type({
                'configurations?': type(
                  type({}).describe('Object with custom configurations of the Content Type tab.'),
                )
                  .array()
                  .describe(
                    'Custom configurations of the Content Type tab. Varies depending on the Content Type schema defined in the FastStore project.',
                  ),
                'name?': type('string').describe('Name of the Content Type tab.'),
              }).describe('Object with data about a specific Content Type tab.'),
            )
              .array()
              .describe(
                'Array with data of the `configurationSchemaSets` tabs specified in the FastStore project.',
              ),
            'id?': type('string').describe(
              'Content Type identifier specified in the FastStore project.',
            ),
            'name?': type('string').describe(
              'Content Type name specified in the FastStore project.',
            ),
          }).describe('Object with data of a specific Content Type.'),
        )
          .array()
          .describe('Array with data of each Content Type.'),
      }).describe(''),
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
      type({
        builderId: type('string'),
        'content-type': type('string'),
        'versionId?': type('string'),
        'releaseId?': type('string'),
        'filters[{field}]?': type('string'),
      }),
    )
    .output(
      type({
        'data?': type(
          type({
            'id?': type('string').describe(
              'Document ID presented in the URL path of a CMS preview.',
            ),
            'name?': type('string').describe('Name of the page created via the CMS interface.'),
            'parameters?': type({}).describe(
              'Object with the configuration values of a `configurationSchemaSets` tab. Varies depending on the Content Type schema defined in the FastStore project.',
            ),
            'sections?': type(
              type({
                'data?': type({}).describe(
                  'Custom field values of the Section. Varies depending on the Section schema defined in the FastStore project.',
                ),
                'id?': type('string').describe('Section ID.'),
                'name?': type('string').describe('Section name.'),
              }).describe('Object with data about a specific section.'),
            )
              .array()
              .describe('Sections that compose the page.'),
            'status?': type('string').describe('Current status of the page.'),
            'type?': type('string').describe(
              'Name of the Content Type defined in the FastStore project.',
            ),
            'versionId?': type('string').describe('Version ID.'),
            'versionStatus?': type('string').describe('Version status.'),
          }).describe('Object with data from a specific page.'),
        )
          .array()
          .describe('Array with data from all pages of the given Content Type.'),
        'hasNextPage?': type('boolean').describe('Indicates if there are more items to fetch.'),
        'totalItems?': type('number.integer').describe('Total number of results.'),
      }).describe(''),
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
      type({
        builderId: type('string'),
        'content-type': type('string'),
        'document-id': type('string'),
        'versionId?': type('string'),
        'releaseId?': type('string'),
      }),
    )
    .output(
      type({
        id: type('string').describe('Document ID.'),
        name: type('string').describe('Name of the page created in the CMS app.'),
        'sections?': type(
          type({
            data: type({}).describe(
              'Content of the Section. Varies depending on the Section schema defined in the FastStore project.',
            ),
            id: type('string').describe('Section ID.'),
            name: type('string').describe('Section name.'),
          }).describe('Object with data about a specific section.'),
        )
          .array()
          .describe('Sections that compose the page.'),
        status: type('string').describe('Current status of the page.'),
        type: type('string').describe('Name of the Content Type defined in the FastStore project.'),
        'versionId?': type('string').describe('Version ID.'),
        'versionStatus?': type('string').describe('Version status'),
      }).describe('Object containing the data related to a specific page.'),
    ),
}
