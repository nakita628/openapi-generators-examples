import { os } from '@orpc/server'
import { TypeaheadListRequestSchema, TypeaheadListResponseSchema } from '../components'

export const getResourceTypeaheadUrlPathPlaceholder = os
  .route({
    method: 'GET',
    path: '/resource_typeahead_url_path_placeholder',
    tags: ['Lookups'],
    summary: 'Get lookup typeahead results',
    description:
      "_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nGets typeahead results to render as a dropdown list in the resource lookup input field.\n\nWhen the user types into the lookup input field, Asana will send a request containing the entered string to the application's `typeahead_url`. The list of [TypeaheadItem](/reference/lookups#typeaheaditem)s in the response will then be rendered in a dropdown list. When the user selects an item from the list, Asana will send a [resource attach](/reference/attachresource) request to the app server, then process the response and render the attached resource in the widget.",
    successDescription: 'Successfully retrieved typeahead results.',
  })
  .input(TypeaheadListRequestSchema)
  .output(TypeaheadListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
