import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ticket_type_id: type('string'),
      name: type('string').describe('The name of the ticket type attribute'),
      'description?': type('string').describe(
        'The description of the attribute presented to the teammate or contact',
      ),
      data_type: type(
        "'string' | 'list' | 'integer' | 'decimal' | 'boolean' | 'datetime' | 'files'",
      ).describe('The data type of the attribute'),
      'required_to_create?': type('boolean').describe(
        'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
      ),
      'required_to_create_for_contacts?': type('boolean').describe(
        'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
      ),
      'visible_on_create?': type('boolean').describe(
        'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
      ),
      'visible_to_contacts?': type('boolean').describe(
        'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
      ),
      'multiline?': type('boolean').describe(
        'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
      ),
      'list_items?': type('string').describe(
        'A comma delimited list of items for the attribute value (only applicable to list attributes)',
      ),
      'allow_multiple_values?': type('boolean').describe(
        'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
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
    type({
      ticket_type_id: type('string'),
      attribute_id: type('string'),
      'name?': type('string').describe('The name of the ticket type attribute'),
      'description?': type('string').describe(
        'The description of the attribute presented to the teammate or contact',
      ),
      'required_to_create?': type('boolean').describe(
        'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
      ),
      'required_to_create_for_contacts?': type('boolean').describe(
        'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
      ),
      'visible_on_create?': type('boolean').describe(
        'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
      ),
      'visible_to_contacts?': type('boolean').describe(
        'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
      ),
      'multiline?': type('boolean').describe(
        'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
      ),
      'list_items?': type('string').describe(
        'A comma delimited list of items for the attribute value (only applicable to list attributes)',
      ),
      'allow_multiple_values?': type('boolean').describe(
        'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
      ),
      'archived?': type('boolean').describe(
        'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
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
  .input(type({ ticket_type_id: type('string') }))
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
    type({
      ticket_type_id: type('string'),
      'name?': type('string').describe('The name of the ticket type.'),
      'description?': type('string').describe('The description of the ticket type.'),
      'category?': type("'Customer' | 'Back-office' | 'Tracker'").describe(
        'Category of the Ticket Type.',
      ),
      'icon?': type('string').describe('The icon of the ticket type.'),
      'archived?': type('boolean').describe('The archived status of the ticket type.'),
      'is_internal?': type('boolean').describe(
        'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
      ),
    }),
  )
  .output(TicketTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
