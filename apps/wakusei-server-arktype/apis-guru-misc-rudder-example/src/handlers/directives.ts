import { os } from '@orpc/server'
import { type } from 'arktype'
import { DirectiveNewSchema, DirectiveSchema } from '../components'

export const getDirectives = os
  .route({
    method: 'GET',
    path: '/directives',
    tags: ['Directives'],
    summary: 'List all directives',
    description: 'List all directives',
    successDescription: 'Directives information',
  })
  .output(
    type({
      action: type("'listDirectives'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDirectives = os
  .route({
    method: 'PUT',
    path: '/directives',
    tags: ['Directives'],
    summary: 'Create a directive',
    description:
      'Create a new directive from provided parameters. You can specify a source directive to clone it.',
    successDescription: 'Directives information',
  })
  .input(DirectiveNewSchema)
  .output(
    type({
      action: type("'createDirective'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectivesDirectiveId = os
  .route({
    method: 'GET',
    path: '/directives/{directiveId}',
    tags: ['Directives'],
    summary: 'Get directive details',
    description: 'Get all information about a given directive',
    successDescription: 'Directives information',
  })
  .input(type({ directiveId: type('string.uuid') }))
  .output(
    type({
      action: type("'directiveDetails'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDirectivesDirectiveId = os
  .route({
    method: 'POST',
    path: '/directives/{directiveId}',
    tags: ['Directives'],
    summary: 'Update a directive details',
    description: 'Update directive information',
    successDescription: 'Directives information',
  })
  .input(
    type({
      directiveId: type('string.uuid'),
      'displayName?': type('string').describe('Human readable name of the directive'),
      'enabled?': type('boolean').describe('Is the directive enabled'),
      'id?': type('string.uuid').describe('Directive id'),
      'longDescription?': type('string').describe(
        'Description of the technique (rendered as markdown)',
      ),
      'parameters?': type({}).describe('Directive parameters (depends on the source technique)'),
      'policyMode?': type("'enforce' | 'audit'").describe('Policy mode of the directive'),
      'priority?': type('number.integer >= 0 & number.integer <= 10').describe(
        'Directive priority. `0` has highest priority.',
      ),
      'shortDescription?': type('string').describe('One line directive description'),
      'system?': type('boolean').describe('If true it is an internal Rudder directive'),
      'tags?': type(type({ 'name?': type('string').describe('Value of the `name` key') })).array(),
      'techniqueName?': type('string').describe('Directive id'),
      'techniqueVersion?': type('string').describe('Directive id'),
    }),
  )
  .output(
    type({
      action: type("'updateDirective'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDirectivesDirectiveId = os
  .route({
    method: 'DELETE',
    path: '/directives/{directiveId}',
    tags: ['Directives'],
    summary: 'Delete a directive',
    description: 'Delete a directive',
    successDescription: 'Directives information',
  })
  .input(type({ directiveId: type('string.uuid') }))
  .output(
    type({
      action: type("'deleteDirective'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDirectivesDirectiveIdCheck = os
  .route({
    method: 'POST',
    path: '/directives/{directiveId}/check',
    tags: ['Directives'],
    summary: 'Check that update on a directive is valid',
    description: 'Check that update on a directive is valid',
    successDescription: 'Directives information',
  })
  .input(
    type({
      directiveId: type('string.uuid'),
      'displayName?': type('string').describe('Human readable name of the directive'),
      'enabled?': type('boolean').describe('Is the directive enabled'),
      'id?': type('string.uuid').describe('Directive id'),
      'longDescription?': type('string').describe(
        'Description of the technique (rendered as markdown)',
      ),
      'parameters?': type({}).describe('Directive parameters (depends on the source technique)'),
      'policyMode?': type("'enforce' | 'audit'").describe('Policy mode of the directive'),
      'priority?': type('number.integer >= 0 & number.integer <= 10').describe(
        'Directive priority. `0` has highest priority.',
      ),
      'shortDescription?': type('string').describe('One line directive description'),
      'system?': type('boolean').describe('If true it is an internal Rudder directive'),
      'tags?': type(type({ 'name?': type('string').describe('Value of the `name` key') })).array(),
      'techniqueName?': type('string').describe('Directive id'),
      'techniqueVersion?': type('string').describe('Directive id'),
    }),
  )
  .output(
    type({
      action: type("'checkDirective'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
