import { os } from '@orpc/server'
import { type } from 'arktype'
import { FeatureSchema, ItemEntitlementSchema } from '../components'

export const getFeatures = os
  .route({
    method: 'GET',
    path: '/features',
    tags: ['features'],
    summary: 'List features',
    description:
      'Retrieves a list of features meeting **all**\nthe conditions specified in the filter parameters.\n',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
      'name?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type("'active' | 'archived' | 'draft'").describe(
            '* `active` - A `draft` or an `archived` feature can be changed to `active`. Any [item](item_entitlements) or [subscription entitlements](subscription_entitlements) defined for the feature take effect immediately.\n* `archived` - An `active` feature can be changed to `archived`. Once `archived`, no **new** [item](item_entitlements) or [subscription entitlements](subscription_entitlements) can be created for the feature. However, any pre-existing item or subscription entitlements from the time that the feature was `active`, remain effective.\n* `draft` - The feature is in an unpublished state. [Item](item_entitlements) and [subscription entitlements](subscription_entitlements) can be created for a draft feature but they are not effective until the feature is active. A feature `status` cannot be changed back to `draft` once it is in `active` or `archived` `status`.\n',
          ),
          'is_not?': type("'active' | 'archived' | 'draft'").describe(
            '* `active` - A `draft` or an `archived` feature can be changed to `active`. Any [item](item_entitlements) or [subscription entitlements](subscription_entitlements) defined for the feature take effect immediately.\n* `archived` - An `active` feature can be changed to `archived`. Once `archived`, no **new** [item](item_entitlements) or [subscription entitlements](subscription_entitlements) can be created for the feature. However, any pre-existing item or subscription entitlements from the time that the feature was `active`, remain effective.\n* `draft` - The feature is in an unpublished state. [Item](item_entitlements) and [subscription entitlements](subscription_entitlements) can be created for a draft feature but they are not effective until the feature is active. A feature `status` cannot be changed back to `draft` once it is in `active` or `archived` `status`.\n',
          ),
          'in?': type("'active' | 'archived' | 'draft'").describe(
            '* `active` - A `draft` or an `archived` feature can be changed to `active`. Any [item](item_entitlements) or [subscription entitlements](subscription_entitlements) defined for the feature take effect immediately.\n* `archived` - An `active` feature can be changed to `archived`. Once `archived`, no **new** [item](item_entitlements) or [subscription entitlements](subscription_entitlements) can be created for the feature. However, any pre-existing item or subscription entitlements from the time that the feature was `active`, remain effective.\n* `draft` - The feature is in an unpublished state. [Item](item_entitlements) and [subscription entitlements](subscription_entitlements) can be created for a draft feature but they are not effective until the feature is active. A feature `status` cannot be changed back to `draft` once it is in `active` or `archived` `status`.\n',
          ),
          'not_in?': type("'active' | 'archived' | 'draft'").describe(
            '* `active` - A `draft` or an `archived` feature can be changed to `active`. Any [item](item_entitlements) or [subscription entitlements](subscription_entitlements) defined for the feature take effect immediately.\n* `archived` - An `active` feature can be changed to `archived`. Once `archived`, no **new** [item](item_entitlements) or [subscription entitlements](subscription_entitlements) can be created for the feature. However, any pre-existing item or subscription entitlements from the time that the feature was `active`, remain effective.\n* `draft` - The feature is in an unpublished state. [Item](item_entitlements) and [subscription entitlements](subscription_entitlements) can be created for a draft feature but they are not effective until the feature is active. A feature `status` cannot be changed back to `draft` once it is in `active` or `archived` `status`.\n',
          ),
        }),
      ),
      'type?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type("'switch' | 'custom' | 'quantity' | 'range'").describe(
            '* `switch` - A switch or toggle is a feature that an item or subscription can be either fully entitled to or not entitled to at all.\n* `custom` - The entitlement levels available for this feature are defined as a set of custom values. For example, a feature `Email Support` can have entitlement levels as `24×7` and `24×5`.\n* `quantity` - The feature is quantity-based and entitlement levels available for it are a set of predefined number of quantity units. For example, a feature with `name` such as `number of users` can have entitlement levels of say, `5`, `20`, `50`, and `100`. `levels[is_unlimited]` is used for specifying the "unlimited" entitlement level.\n* `range` - The feature is quantity-based and the entitlement levels available for it are the set of whole numbers within a range. The range is defined by a minimum and a maximum value. For example, a feature such as `number of users` can have entitlement levels starting at `5` users and go up to `50000`. `levels[is_unlimited]` is used for specifying the "unlimited" entitlement level.\n',
          ),
          'is_not?': type("'switch' | 'custom' | 'quantity' | 'range'").describe(
            '* `switch` - A switch or toggle is a feature that an item or subscription can be either fully entitled to or not entitled to at all.\n* `custom` - The entitlement levels available for this feature are defined as a set of custom values. For example, a feature `Email Support` can have entitlement levels as `24×7` and `24×5`.\n* `quantity` - The feature is quantity-based and entitlement levels available for it are a set of predefined number of quantity units. For example, a feature with `name` such as `number of users` can have entitlement levels of say, `5`, `20`, `50`, and `100`. `levels[is_unlimited]` is used for specifying the "unlimited" entitlement level.\n* `range` - The feature is quantity-based and the entitlement levels available for it are the set of whole numbers within a range. The range is defined by a minimum and a maximum value. For example, a feature such as `number of users` can have entitlement levels starting at `5` users and go up to `50000`. `levels[is_unlimited]` is used for specifying the "unlimited" entitlement level.\n',
          ),
          'in?': type("'switch' | 'custom' | 'quantity' | 'range'").describe(
            '* `switch` - A switch or toggle is a feature that an item or subscription can be either fully entitled to or not entitled to at all.\n* `custom` - The entitlement levels available for this feature are defined as a set of custom values. For example, a feature `Email Support` can have entitlement levels as `24×7` and `24×5`.\n* `quantity` - The feature is quantity-based and entitlement levels available for it are a set of predefined number of quantity units. For example, a feature with `name` such as `number of users` can have entitlement levels of say, `5`, `20`, `50`, and `100`. `levels[is_unlimited]` is used for specifying the "unlimited" entitlement level.\n* `range` - The feature is quantity-based and the entitlement levels available for it are the set of whole numbers within a range. The range is defined by a minimum and a maximum value. For example, a feature such as `number of users` can have entitlement levels starting at `5` users and go up to `50000`. `levels[is_unlimited]` is used for specifying the "unlimited" entitlement level.\n',
          ),
          'not_in?': type("'switch' | 'custom' | 'quantity' | 'range'").describe(
            '* `switch` - A switch or toggle is a feature that an item or subscription can be either fully entitled to or not entitled to at all.\n* `custom` - The entitlement levels available for this feature are defined as a set of custom values. For example, a feature `Email Support` can have entitlement levels as `24×7` and `24×5`.\n* `quantity` - The feature is quantity-based and entitlement levels available for it are a set of predefined number of quantity units. For example, a feature with `name` such as `number of users` can have entitlement levels of say, `5`, `20`, `50`, and `100`. `levels[is_unlimited]` is used for specifying the "unlimited" entitlement level.\n* `range` - The feature is quantity-based and the entitlement levels available for it are the set of whole numbers within a range. The range is defined by a minimum and a maximum value. For example, a feature such as `number of users` can have entitlement levels starting at `5` users and go up to `50000`. `levels[is_unlimited]` is used for specifying the "unlimited" entitlement level.\n',
          ),
        }),
      ),
      'metered?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ 'is?': "'true' | 'false'" }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({ feature: FeatureSchema.describe('Resource object representing feature') }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeatures = os
  .route({
    method: 'POST',
    path: '/features',
    tags: ['features'],
    summary: 'Create a feature',
    description:
      'Creates a new feature.  \n**Note:** This operation creates non-metered features only. To create a metered feature, use the [Create a metered feature](/docs/api/metered_features#create_a_metered_feature) operation.\n',
  })
  .output(type({ feature: FeatureSchema.describe('Resource object representing feature\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeaturesFeatureIdDelete = os
  .route({
    method: 'POST',
    path: '/features/{feature-id}/delete',
    tags: ['features'],
    summary: 'Delete a feature',
    description:
      'Deletes a feature. Any entitlements and subscription entitlements defined for the feature are also removed. This action is not permissible when the `status`\nof the feature is `active`\n.\n',
  })
  .input(type({ 'feature-id': type('string') }))
  .output(type({ feature: FeatureSchema.describe('Resource object representing feature\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeaturesFeatureId = os
  .route({
    method: 'GET',
    path: '/features/{feature-id}',
    tags: ['features'],
    summary: 'Retrieve a feature',
    description: 'Retrieve a specific feature using its ID.\n',
  })
  .input(type({ 'feature-id': type('string') }))
  .output(type({ feature: FeatureSchema.describe('Resource object representing feature\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeaturesFeatureId = os
  .route({
    method: 'POST',
    path: '/features/{feature-id}',
    tags: ['features'],
    summary: 'Update a feature',
    description:
      'Updates a specific feature.  \n**Note**\n\nThe list of objects `levels[]` provided as part of this operation fully replaces the existing list of objects [levels[]](/docs/api/features/feature-object#levels) of the feature.\n\n### Considerations when modifying `levels`\n\nThis section describes validations that are performed by Chargebee when modifying the `levels` list of objects for the feature, using this operation.\n\n#### Adding `levels`\n\nAdding a new object to the `levels[]` list is allowed if and only if the feature [type](/docs/api/features/feature-object#type) is `quantity` or `custom`\n\n#### Removing `levels`\n\nRemoving an existing object in the `levels[]` list is not allowed if the `value` for that object is currently mapped to one or more [item_entitlement](/docs/api/item_entitlements)s or [subscription_entitlement](/docs/api/subscription_entitlements)s.\n\n#### Reordering `levels`\n\n**Note**\n\nThe validation described in this section is only applicable for features of `type` `custom`\n\nIf any of `levels[].value` are currently mapped to `item_entitlement`s or `subscription_entitlement`s, then the relative order of the corresponding `levels[].level` must be preserved when invoking this operation.\n\nFor example, consider that the `levels[]` list is currently in the state shown below. (For brevity, only the `value` and `level` key are shown here and the JSONs have been compacted.)\n\n```js\n\n{\n    "levels":[{\n        "value":"email-basic",\n        "level":0\n    },{\n        "value":"email-rise",\n        "level":1\n    },{\n        "value":"email-advanced",\n        "level":2\n    },{\n        "value":"email-pro",\n        "level":3\n    },{\n        "value":"email-scale",\n        "level":4\n    }]\n}\n\n```\n\nNow consider that `email-rise`, `email-advanced`, and `email-pro` have already been mapped to `item_entitlement`s or `subscription_entitlement`s. As seen in the above object, the relative order of `levels[].level` is such that `email-rise` \\< `email-advanced` \\< `email-pro`.\n\nInvoking this API to change `levels[]` to the state below is allowed since the relative order of `level` corresponding to `email-rise`, `email-advanced`, and `email-pro` has been preserved.\n\n```js\n\n{\n    "levels":[{\n        "value":"email-basic",\n        "level":0\n    },{\n        "value":"email-rise",\n        "level":1\n    },{\n        "value":"email-scale",\n        "level":2\n    },{\n        "value":"email-advanced",\n        "level":3\n    },{\n        "value":"email-pro",\n        "level":4\n    }]\n}\n\n```\n\nHowever, changing `levels[]` to the state shown below is not permissible because the `level` of `email-advanced` is provided as greater than the `level` of `email-pro`, thereby disrupting the original order.\n\n```js\n\n{\n    "levels":[{\n        "value":"email-basic",\n        "level":0\n    },{\n        "value":"email-rise",\n        "level":1\n    },{\n        "value":"email-pro",\n        "level":2\n    },{\n        "value":"email-advanced",\n        "level":3\n    },{\n        "value":"email-scale",\n        "level":4\n    }]\n}\n\n```\n\n',
  })
  .input(type({ 'feature-id': type('string') }))
  .output(type({ feature: FeatureSchema.describe('Resource object representing feature\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeaturesFeatureIdArchiveCommand = os
  .route({
    method: 'POST',
    path: '/features/{feature-id}/archive_command',
    tags: ['features'],
    summary: 'Archive a feature',
    description:
      'Archives an `active` feature so that no **new** [entitlements](/docs/api/entitlements) or [subscription entitlements](/docs/api/subscription_entitlements) can be created towards the feature. Any pre-existing item or subscription entitlements from the time that the feature was `active` remain effective. This operation changes the [status](/docs/api/features/feature-object#status) of the feature to `archived`.  \n\n### Prerequisites \\& Constraints\n\n* Only a feature in `active` status can be archived.\n* Calling this endpoint on a feature that is already `archived` returns it unchanged.\n* A `draft` feature cannot be archived.\n',
  })
  .input(type({ 'feature-id': type('string') }))
  .output(type({ feature: FeatureSchema.describe('Resource object representing feature\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeaturesFeatureIdActivateCommand = os
  .route({
    method: 'POST',
    path: '/features/{feature-id}/activate_command',
    tags: ['features'],
    summary: 'Activate a feature',
    description:
      'Activates a `draft` feature so that any [entitlements](/docs/api/entitlements) or [subscription entitlements](/docs/api/subscription_entitlements) defined towards it take effect immediately. This operation changes the [status](/docs/api/features/feature-object#status) of the feature to `active`.  \n\n### Prerequisites \\& Constraints\n\n* Only a feature in `draft` status can be activated.\n* Calling this endpoint on a feature that is already `active` returns it unchanged.\n* An `archived` feature cannot be reactivated using this endpoint. Use [Reactivate a feature](/docs/api/features/reactivate-a-feature) instead.\n',
  })
  .input(type({ 'feature-id': type('string') }))
  .output(type({ feature: FeatureSchema.describe('Resource object representing feature\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeaturesFeatureIdReactivateCommand = os
  .route({
    method: 'POST',
    path: '/features/{feature-id}/reactivate_command',
    tags: ['features'],
    summary: 'Reactivate a feature',
    description:
      'Reactivates an archived feature so that **new** [entitlements](/docs/api/entitlements) or [subscription entitlements](/docs/api/subscription_entitlements) can be created towards the feature. This operation changes the [status](/docs/api/features/feature-object#status) of the feature to `active`.  \n\n### Prerequisites \\& Constraints\n\n* Only a feature in `archived` status can be reactivated.\n* Calling this endpoint on a feature that is already `active` returns it unchanged.\n* A `draft` feature cannot be reactivated using this endpoint. Use [Activate a feature](/docs/api/features/activate-a-feature) instead.\n',
  })
  .input(type({ 'feature-id': type('string') }))
  .output(type({ feature: FeatureSchema.describe('Resource object representing feature\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeaturesFeatureIdItemEntitlements = os
  .route({
    method: 'GET',
    path: '/features/{feature-id}/item_entitlements',
    tags: ['features'],
    summary: 'List item entitlements for a feature',
    description:
      '**Deprecated**\nThis operation is deprecated and no longer maintained. Migrate your integration to [List entitlements](/docs/api/entitlements/list-all-entitlements).\n\nRetrieves a list of all the `item_entitlement`\ns for the `feature`\nspecified.\n',
  })
  .input(
    type({
      'feature-id': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          item_entitlement: ItemEntitlementSchema.describe(
            'Resource object representing item_entitlement',
          ),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeaturesFeatureIdItemEntitlements = os
  .route({
    method: 'POST',
    path: '/features/{feature-id}/item_entitlements',
    tags: ['features'],
    summary: 'Upsert or remove item entitlements for a feature',
    description:
      '**Deprecated**\nThis operation is deprecated and no longer maintained. Migrate your integration to [Manage entitlements](/docs/api/entitlements/upsert-or-remove-entitlements-for-a-feature).  \n**Warning**\nThis operation is not supported when [grandfathering](/docs/api/entitlements) is enabled.\n\nUpserts or removes a set of `item_entitlement`s for an `feature` depending on the `action` specified. The API returns the upserted or deleted `item_entitlements` after successfully completing the operation. The operation returns an error when the first `item_entitlement` fails to be processed. Either all the `item_entitlement`s provided in the request are processed or none.\n',
  })
  .input(type({ 'feature-id': type('string') }))
  .output(
    type({
      list: type(
        type({
          item_entitlement: ItemEntitlementSchema.describe(
            'Resource object representing item_entitlement',
          ),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
