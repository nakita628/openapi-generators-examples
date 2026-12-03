import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateTicketTypeRequestSchema,
  TicketTypeAttributeSchema,
  TicketTypeListSchema,
  TicketTypeSchema,
} from '../components'

export const postTicketTypesTicketTypeIdAttributes = os
  .route({
    method: 'POST',
    path: '/ticket_types/{ticket_type_id}/attributes',
    tags: ['Ticket Type Attributes'],
    summary: 'Create a new attribute for a ticket type',
    description: 'You can create a new attribute for a ticket type.',
    successDescription: 'Ticket Type Attribute created',
  })
  .input(
    z.object({
      ticket_type_id: z.string(),
      name: z
        .string()
        .meta({ description: 'The name of the ticket type attribute', examples: ['Bug Priority'] }),
      description: z
        .string()
        .meta({
          description: 'The description of the attribute presented to the teammate or contact',
          examples: ['Priority level of the bug'],
        })
        .exactOptional(),
      data_type: z
        .enum(['string', 'list', 'integer', 'decimal', 'boolean', 'datetime', 'files'])
        .meta({ description: 'The data type of the attribute', examples: ['string'] }),
      required_to_create: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
          examples: [false],
        })
        .exactOptional(),
      required_to_create_for_contacts: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
          examples: [false],
        })
        .exactOptional(),
      visible_on_create: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
          examples: [true],
        })
        .exactOptional(),
      visible_to_contacts: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
          examples: [true],
        })
        .exactOptional(),
      multiline: z
        .boolean()
        .meta({
          description:
            'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
          examples: [false],
        })
        .exactOptional(),
      list_items: z
        .string()
        .meta({
          description:
            'A comma delimited list of items for the attribute value (only applicable to list attributes)',
          examples: ['Low Priority,Medium Priority,High Priority'],
        })
        .exactOptional(),
      allow_multiple_values: z
        .boolean()
        .meta({
          description:
            'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .output(TicketTypeAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTicketTypesTicketTypeIdAttributesAttributeId = os
  .route({
    method: 'PUT',
    path: '/ticket_types/{ticket_type_id}/attributes/{attribute_id}',
    tags: ['Ticket Type Attributes'],
    summary: 'Update an existing attribute for a ticket type',
    description: 'You can update an existing attribute for a ticket type.',
    successDescription: 'Ticket Type Attribute updated',
  })
  .input(
    z.object({
      ticket_type_id: z.string(),
      attribute_id: z.string(),
      name: z
        .string()
        .meta({ description: 'The name of the ticket type attribute', examples: ['Bug Priority'] })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The description of the attribute presented to the teammate or contact',
          examples: ['Priority level of the bug'],
        })
        .exactOptional(),
      required_to_create: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
          examples: [false],
        })
        .exactOptional(),
      required_to_create_for_contacts: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
          examples: [false],
        })
        .exactOptional(),
      visible_on_create: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
          examples: [true],
        })
        .exactOptional(),
      visible_to_contacts: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
          examples: [true],
        })
        .exactOptional(),
      multiline: z
        .boolean()
        .meta({
          description:
            'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
          examples: [false],
        })
        .exactOptional(),
      list_items: z
        .string()
        .meta({
          description:
            'A comma delimited list of items for the attribute value (only applicable to list attributes)',
          examples: ['Low Priority,Medium Priority,High Priority'],
        })
        .exactOptional(),
      allow_multiple_values: z
        .boolean()
        .meta({
          description:
            'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
          examples: [false],
        })
        .exactOptional(),
      archived: z
        .boolean()
        .meta({
          description:
            'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .output(TicketTypeAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTicketTypes = os
  .route({
    method: 'GET',
    path: '/ticket_types',
    tags: ['Ticket Types'],
    summary: 'List all ticket types',
    description:
      'You can get a list of all ticket types for a workspace. The list includes archived ticket types and ticket types that Intercom creates itself.',
    successDescription: 'successful',
  })
  .output(TicketTypeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTicketTypes = os
  .route({
    method: 'POST',
    path: '/ticket_types',
    tags: ['Ticket Types'],
    summary: 'Create a ticket type',
    description:
      'You can create a new ticket type.\n> 📘 Creating ticket types.\n>\n> Every ticket type will be created with two default attributes: _default_title_ and _default_description_.\n> For the `icon` propery, use an emoji from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
    successDescription: 'Ticket type created',
  })
  .input(CreateTicketTypeRequestSchema)
  .output(TicketTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTicketTypesTicketTypeId = os
  .route({
    method: 'GET',
    path: '/ticket_types/{ticket_type_id}',
    tags: ['Ticket Types'],
    summary: 'Retrieve a ticket type',
    description:
      'You can fetch the details of a single ticket type. Archived ticket types are returned as well.',
    successDescription: 'Ticket type found',
  })
  .input(z.object({ ticket_type_id: z.string() }))
  .output(TicketTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTicketTypesTicketTypeId = os
  .route({
    method: 'PUT',
    path: '/ticket_types/{ticket_type_id}',
    tags: ['Ticket Types'],
    summary: 'Update a ticket type',
    description:
      '\nYou can update a ticket type.\n\n> 📘 Updating a ticket type.\n>\n> For the `icon` propery, use an emoji from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
    successDescription: 'Ticket type updated',
  })
  .input(
    z.object({
      ticket_type_id: z.string(),
      name: z
        .string()
        .meta({ description: 'The name of the ticket type.', examples: ['Bug'] })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The description of the ticket type.',
          examples: ['A bug has been occured'],
        })
        .exactOptional(),
      category: z
        .enum(['Customer', 'Back-office', 'Tracker'])
        .meta({ description: 'Category of the Ticket Type.', examples: ['Customer'] })
        .exactOptional(),
      icon: z
        .string()
        .default('🎟️')
        .meta({ description: 'The icon of the ticket type.', examples: ['🐞'] })
        .exactOptional(),
      archived: z
        .boolean()
        .meta({ description: 'The archived status of the ticket type.', examples: [false] })
        .exactOptional(),
      is_internal: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .output(TicketTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
