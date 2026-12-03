import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ shareHash: z.string(), include: z.literal('share').exactOptional() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      include: z
        .string()
        .meta({ examples: ['share'] })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      cssStyles: z
        .string()
        .meta({
          examples: [
            '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}     ',
          ],
        })
        .exactOptional(),
      elements: z
        .array(
          z.object({
            id: z
              .int()
              .meta({
                description:
                  "ID of the form element. If you're adding a new element to the form, do not include this field.",
                examples: [123],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of the form element.', examples: ['Your name'] })
              .exactOptional(),
            order: z
              .int()
              .meta({
                description:
                  'The order the fields will be displayed to the recipient. Starts at 0. ',
                examples: [0],
              })
              .exactOptional(),
            settings: z
              .object({
                isRequired: z
                  .boolean()
                  .meta({
                    description: 'True is the form element is required for submission. ',
                    examples: [true],
                  })
                  .exactOptional(),
                senderEmail: z
                  .boolean()
                  .meta({ examples: [false] })
                  .exactOptional(),
                useAsFolderName: z
                  .boolean()
                  .meta({
                    description:
                      'True if the submitted response should be used as the name for the new folder. ',
                    examples: [false],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            type: z
              .enum(['name', 'email', 'text', 'textarea', 'upload_area'])
              .meta({ description: 'Type of form field to use.', examples: ['name'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      formDescription: z
        .string()
        .meta({
          description: 'Set a description for the form that will be visible to recipients. ',
          examples: ['Send your files'],
        })
        .exactOptional(),
      submitButtonText: z
        .string()
        .meta({
          description: 'Text to be displayed on the submission button.',
          examples: ['Send Files'],
        })
        .exactOptional(),
      successMessage: z
        .string()
        .meta({
          description: 'Text to be displayed when a recipient has submitted the form. ',
          examples: ['Your files were uploaded'],
        })
        .exactOptional(),
    }),
  )
  .output(FormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
