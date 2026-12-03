import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmptyResponseSchema, FormEntryResponseSchema, FormResponseSchema } from '../components'

export const getForms = os
  .route({
    method: 'GET',
    path: '/forms',
    tags: ['Form'],
    summary: 'Get receive folder form settings',
    description:
      'Get the information for the [file upload form](/docs/account/05-file-sharing/05-form-builder) assigned to a [receive folder](/docs/account/05-file-sharing/04-receive-folders) by its shareHash. The form details will return all the input field settings and the CSS for the form.\n\nUse the `include` parameter (with the value **share**) to also get the details of the associated receive folder.\n\n**Note**\n\n- If you prefer to find a form by its ID, you can use the [GET /forms/{id}](#operation/getFormById) endpoint instead. \n',
    successDescription: 'successful operation',
  })
  .input(type({ shareHash: type('string'), 'include?': type("'share'") }))
  .output(FormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormsEntriesId = os
  .route({
    method: 'GET',
    path: '/forms/entries/{id}',
    tags: ['Form'],
    summary: 'Get form data entries for a receive',
    description:
      'Returns the form data entries for a specific form for a receive. Optional parameters can be included in the call to manage larger data sets.\n',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(FormEntryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFormsEntriesId = os
  .route({
    method: 'DELETE',
    path: '/forms/entries/{id}',
    tags: ['Form'],
    summary: 'Delete a receive form submission',
    description:
      'Deletes a form submission entry, which represents one time that a visitor filled out the form and uploaded files. This deletes only the record of the submission (the date, the values entered in the form and the names of the files uploaded by the visitor).The share and any associated file resources will not be deleted by this. \n\n**Notes**:\n\n- Use the [GET /form/entries/{formId}](#operation/getFormMessageById) to list the submissions and obtain the ID of the entry you want to delete\n- You must have the [DeleteFormData permission](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) in order to use this operation\n- It is not possible to un-delete data that is removed in this way\n',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormsId = os
  .route({
    method: 'GET',
    path: '/forms/{id}',
    tags: ['Form'],
    summary: 'Get receive folder form by Id',
    description:
      'Returns the [file upload form](/docs/account/05-file-sharing/05-form-builder) assigned to a [receive folder](/docs/account/05-file-sharing/04-receive-folders). The form details will return all the input fields and their settings. \n\nUse the `include` parameter (with the value **share**) to also retrieve the details of the associated receive folder. \n\n**Note**\n\nIf you prefer to find a form by its shareHash, you can use the [GET /forms](#operation/getFormByShareHash) endpoint instead. \n',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'include?': type('string'),
    }),
  )
  .output(FormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFormsId = os
  .route({
    method: 'PATCH',
    path: '/forms/{id}',
    tags: ['Form'],
    summary: 'Updates a form with given parameters',
    description:
      "Add, update, or delete a form's parameters. This will alter how your users/customers will see and interact with the form when sending you files. \n\n**Notes**\n\n*This call will **replace** your current form in its entirety.* If you want to keep any existing elements unchanged, be sure to submit the call with an element's current settings to preserve them.                          ",
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cssStyles?': type('string'),
      'elements?': type(
        type({
          'id?': type('number.integer').describe(
            "ID of the form element. If you're adding a new element to the form, do not include this field.",
          ),
          'name?': type('string').describe('Name of the form element.'),
          'order?': type('number.integer').describe(
            'The order the fields will be displayed to the recipient. Starts at 0. ',
          ),
          'settings?': type({
            'isRequired?': type('boolean').describe(
              'True is the form element is required for submission. ',
            ),
            'senderEmail?': 'boolean',
            'useAsFolderName?': type('boolean').describe(
              'True if the submitted response should be used as the name for the new folder. ',
            ),
          }),
          'type?': type("'name' | 'email' | 'text' | 'textarea' | 'upload_area'").describe(
            'Type of form field to use.',
          ),
        }),
      ).array(),
      'formDescription?': type('string').describe(
        'Set a description for the form that will be visible to recipients. ',
      ),
      'submitButtonText?': type('string').describe(
        'Text to be displayed on the submission button.',
      ),
      'successMessage?': type('string').describe(
        'Text to be displayed when a recipient has submitted the form. ',
      ),
    }),
  )
  .output(FormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
