import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmptyResponseSchema, FormEntryResponseSchema, FormResponseSchema } from '../components'

const t = initTRPC.create()

export const formsRouter = t.router({
  getForms: t.procedure
    .input(v.object({ shareHash: v.string(), include: v.optional(v.literal('share')) }))
    .output(FormResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormsEntriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(FormEntryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFormsEntriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['share'] }))),
      }),
    )
    .output(FormResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFormsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        cssStyles: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}     ',
              ],
            }),
          ),
        ),
        elements: v.optional(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "ID of the form element. If you're adding a new element to the form, do not include this field.",
                  ),
                  v.metadata({ examples: [123] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Name of the form element.'),
                  v.metadata({ examples: ['Your name'] }),
                ),
                order: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The order the fields will be displayed to the recipient. Starts at 0. ',
                  ),
                  v.metadata({ examples: [0] }),
                ),
                settings: v.partial(
                  v.object({
                    isRequired: v.pipe(
                      v.boolean(),
                      v.description('True is the form element is required for submission. '),
                      v.metadata({ examples: [true] }),
                    ),
                    senderEmail: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    useAsFolderName: v.pipe(
                      v.boolean(),
                      v.description(
                        'True if the submitted response should be used as the name for the new folder. ',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                  }),
                ),
                type: v.pipe(
                  v.picklist(['name', 'email', 'text', 'textarea', 'upload_area']),
                  v.description('Type of form field to use.'),
                  v.metadata({ examples: ['name'] }),
                ),
              }),
            ),
          ),
        ),
        formDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('Set a description for the form that will be visible to recipients. '),
            v.metadata({ examples: ['Send your files'] }),
          ),
        ),
        submitButtonText: v.optional(
          v.pipe(
            v.string(),
            v.description('Text to be displayed on the submission button.'),
            v.metadata({ examples: ['Send Files'] }),
          ),
        ),
        successMessage: v.optional(
          v.pipe(
            v.string(),
            v.description('Text to be displayed when a recipient has submitted the form. '),
            v.metadata({ examples: ['Your files were uploaded'] }),
          ),
        ),
      }),
    )
    .output(FormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
