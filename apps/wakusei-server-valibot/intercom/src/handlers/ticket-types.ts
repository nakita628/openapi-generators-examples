import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ticket_type_id: v.string(),
      name: v.pipe(
        v.string(),
        v.description('The name of the ticket type attribute'),
        v.metadata({ examples: ['Bug Priority'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the attribute presented to the teammate or contact'),
          v.metadata({ examples: ['Priority level of the bug'] }),
        ),
      ),
      data_type: v.pipe(
        v.picklist(['string', 'list', 'integer', 'decimal', 'boolean', 'datetime', 'files']),
        v.description('The data type of the attribute'),
        v.metadata({ examples: ['string'] }),
      ),
      required_to_create: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      required_to_create_for_contacts: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      visible_on_create: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      visible_to_contacts: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      multiline: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      list_items: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A comma delimited list of items for the attribute value (only applicable to list attributes)',
          ),
          v.metadata({ examples: ['Low Priority,Medium Priority,High Priority'] }),
        ),
      ),
      allow_multiple_values: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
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
    v.object({
      ticket_type_id: v.string(),
      attribute_id: v.string(),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the ticket type attribute'),
          v.metadata({ examples: ['Bug Priority'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the attribute presented to the teammate or contact'),
          v.metadata({ examples: ['Priority level of the bug'] }),
        ),
      ),
      required_to_create: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      required_to_create_for_contacts: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      visible_on_create: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      visible_to_contacts: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      multiline: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      list_items: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A comma delimited list of items for the attribute value (only applicable to list attributes)',
          ),
          v.metadata({ examples: ['Low Priority,Medium Priority,High Priority'] }),
        ),
      ),
      allow_multiple_values: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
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
  .input(v.object({ ticket_type_id: v.string() }))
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
    v.object({
      ticket_type_id: v.string(),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the ticket type.'),
          v.metadata({ examples: ['Bug'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the ticket type.'),
          v.metadata({ examples: ['A bug has been occured'] }),
        ),
      ),
      category: v.optional(
        v.pipe(
          v.picklist(['Customer', 'Back-office', 'Tracker']),
          v.description('Category of the Ticket Type.'),
          v.metadata({ examples: ['Customer'] }),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.optional(v.string(), '🎟️'),
          v.description('The icon of the ticket type.'),
          v.metadata({ examples: ['🐞'] }),
        ),
      ),
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description('The archived status of the ticket type.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      is_internal: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
  )
  .output(TicketTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
