import { os } from '@orpc/server'
import { TypeaheadListRequestSchema, TypeaheadListResponseSchema } from '../components'

export const getModalFormTypeaheadUrlPathPlaceholder = os
  .route({
    method: 'GET',
    path: '/modal_form_typeahead_url_path_placeholder',
    tags: ['Modal forms'],
    summary: 'Get modal form typeahead results',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nIf a modal form field is of type `typehead`, this operation gets typeahead results to render as a dropdown list.\n\nWhen the user types into a modal form form field, Asana will send a request containing the entered string to the application\'s `typeahead_url`. The list of [TypeaheadItem](/reference/lookups#typeaheaditem)s in the response will then be rendered in a dropdown list. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/9ddc32f45cb458d111912b8fe8353bf8f682d6b9/ac-form-typeahead.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/9ddc32f45cb458d111912b8fe8353bf8f682d6b9/ac-form-typeahead.png" alt="App components form typeahead request flow"/>\n</a>',
    successDescription: 'Successfully retrieved typeahead results.',
  })
  .input(TypeaheadListRequestSchema)
  .output(TypeaheadListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
