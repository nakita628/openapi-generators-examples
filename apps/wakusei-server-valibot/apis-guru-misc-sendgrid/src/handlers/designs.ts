import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DesignInputSchema,
  DesignOutputSchema,
  DesignOutputSummarySchema,
  MetadataSchema,
} from '../components'

export const getDesigns = os
  .route({
    method: 'GET',
    path: '/designs',
    tags: ['Designs API'],
    summary: 'List Designs',
    description:
      '**This endpoint allows you to retrieve a list of designs already stored in your Design Library**.\n\nA GET request to `/designs` will return a list of your existing designs. This endpoint will not return the pre-built Twilio SendGrid designs. Pre-built designs can be retrieved using the `/designs/pre-builts` endpoint, which is detailed below.\n\nBy default, you will receive 100 results per request; however, you can modify the number of results returned by passing an integer to the `page_size` query parameter.',
  })
  .input(
    v.object({
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page_token: v.optional(v.string()),
      summary: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ _metadata: MetadataSchema, result: v.array(DesignOutputSummarySchema) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDesigns = os
  .route({
    method: 'POST',
    path: '/designs',
    tags: ['Designs API'],
    summary: 'Create Design',
    description:
      '**This endpoint allows you to create a new design**.\n\nYou can add a new design by passing data, including a string of HTML email content, to `/designs`. When creating designs from scratch, be aware of the styling constraints inherent to many email clients. For a list of best practices, see our guide to [Cross-Platform Email Design](https://sendgrid.com/docs/ui/sending-email/cross-platform-html-design/).\n\nThe Design Library can also convert your design’s HTML elements into drag and drop modules that are editable in the Designs Library user interface. For more, visit the [Design and Code Editor documentation](https://sendgrid.com/docs/ui/sending-email/editor/#drag--drop-markup).\n\nBecause the `/designs` endpoint makes it easy to add designs, you can create a design with your preferred tooling or migrate designs you already own without relying on the Design Library UI.',
    successStatus: 201,
  })
  .input(DesignInputSchema)
  .output(DesignOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDesignsPreBuilts = os
  .route({
    method: 'GET',
    path: '/designs/pre-builts',
    tags: ['Designs API'],
    summary: 'List SendGrid Pre-built Designs',
    description:
      '**This endpoint allows you to retrieve a list of pre-built designs provided by Twilio SendGrid**.\n\nUnlike the `/designs` endpoint where *your* designs are stored, a GET request made to `designs/pre-builts` will retrieve a list of the pre-built Twilio SendGrid designs. This endpoint will not return the designs stored in your Design Library.\n\nBy default, you will receive 100 results per request; however, you can modify the number of results returned by passing an integer to the `page_size` query parameter.\n\nThis endpoint is useful for retrieving the IDs of Twilio SendGrid designs that you want to duplicate and modify.',
  })
  .input(
    v.object({
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page_token: v.optional(v.string()),
      summary: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ _metadata: MetadataSchema, result: v.array(DesignOutputSummarySchema) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDesignsPreBuiltsId = os
  .route({
    method: 'GET',
    path: '/designs/pre-builts/{id}',
    tags: ['Designs API'],
    summary: 'Get SendGrid Pre-built Design',
    description:
      '**This endpoint allows you to retrieve a single pre-built design**.\n\nA GET request to `/designs/pre-builts/{id}` will retrieve details about a specific pre-built design.\n\nThis endpoint is valuable when retrieving details about a pre-built design that you wish to duplicate and modify.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DesignOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDesignsPreBuiltsId = os
  .route({
    method: 'POST',
    path: '/designs/pre-builts/{id}',
    tags: ['Designs API'],
    summary: 'Duplicate SendGrid Pre-built Design',
    description:
      '**This endpoint allows you to duplicate one of the pre-built Twilio SendGrid designs**.\n\nLike duplicating one of your existing designs, you are not required to pass any data in the body of a request to this endpoint. If you choose to leave the `name` field blank, your duplicate will be assigned the name of the design it was copied from with the text "Duplicate: " prepended to it. This name change is only a convenience, as the duplicate design will be assigned a unique ID that differentiates it from your other designs. You can retrieve the IDs for Twilio SendGrid pre-built designs using the "List SendGrid Pre-built Designs" endpoint.\n\nYou can modify your duplicate’s name at the time of creation by passing an updated value to the `name` field when making the initial request.\nMore on retrieving design IDs can be found above.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      editor: v.optional(
        v.pipe(v.picklist(['code', 'design']), v.description('The editor used in the UI.')),
      ),
      name: v.optional(
        v.pipe(
          v.optional(v.string(), 'Duplicate: <original design name>'),
          v.description('The name of the new design.'),
        ),
      ),
    }),
  )
  .output(DesignOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDesignsId = os
  .route({
    method: 'GET',
    path: '/designs/{id}',
    tags: ['Designs API'],
    summary: 'Get Design',
    description:
      '**This endpoint allows you to retrieve a single design**.\n\nA GET request to `/designs/{id}` will retrieve details about a specific design in your Design Library.\n\nThis endpoint is valuable when retrieving information stored in a field that you wish to update using a PATCH request.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DesignOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDesignsId = os
  .route({
    method: 'POST',
    path: '/designs/{id}',
    tags: ['Designs API'],
    summary: 'Duplicate Design',
    description:
      '**This endpoint allows you to duplicate one of your existing designs**.\n\nModifying an existing design is often the easiest way to create something new.\n\nYou are not required to pass any data in the body of a request to this endpoint. If you choose to leave the `name` field blank, your duplicate will be assigned the name of the design it was copied from with the text "Duplicate: " prepended to it. This name change is only a convenience, as the duplicate will be assigned a unique ID that differentiates it from your other designs.\n\nYou can modify your duplicate’s name at the time of creation by passing an updated value to the `name` field when making the initial request.\nMore on retrieving design IDs can be found below.',
    successStatus: 201,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      editor: v.optional(
        v.pipe(v.picklist(['code', 'design']), v.description('The editor used in the UI.')),
      ),
      name: v.optional(
        v.pipe(
          v.optional(v.string(), 'Duplicate: <original design name>'),
          v.description('The name of the new design.'),
        ),
      ),
    }),
  )
  .output(DesignOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDesignsId = os
  .route({
    method: 'DELETE',
    path: '/designs/{id}',
    tags: ['Designs API'],
    summary: 'Delete Design',
    description:
      '**This endpoint allows you to delete a single design**.\n\nBe sure to check the ID of the design you intend to delete before making this request; deleting a design is a permanent action.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDesignsId = os
  .route({
    method: 'PATCH',
    path: '/designs/{id}',
    tags: ['Designs API'],
    summary: 'Update Design',
    description:
      '**This endpoint allows you to edit a design**.\n\nThe Design API supports PATCH requests, which allow you to make partial updates to a single design. Passing data to a specific field will update only the data stored in that field; all other fields will be unaltered.\n\nFor example, updating a design\'s name requires that you make a PATCH request to this endpoint with data specified for the `name` field only.\n\n```\n{\n    "name": "<Updated Name>"\n}\n```',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      categories: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            v.maxLength(10),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('The list of categories applied to the design'),
        ),
      ),
      generate_plain_content: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          ),
        ),
      ),
      html_content: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1048576)),
          v.description('The HTML content of the Design.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(100)), 'My Design'),
          v.description('Name of the Design.'),
        ),
      ),
      plain_content: v.optional(
        v.pipe(
          v.optional(
            v.pipe(v.string(), v.maxCodePoints(1048576)),
            '<generated from html_content if left empty>',
          ),
          v.description('Plain text content of the Design.'),
        ),
      ),
      subject: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(5000)), v.description('Subject of the Design.')),
      ),
    }),
  )
  .output(DesignOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
