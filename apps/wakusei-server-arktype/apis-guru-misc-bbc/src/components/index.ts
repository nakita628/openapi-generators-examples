import { type } from 'arktype'

export const ErrorModelSchema = type({
  'fault?': type({ 'detail?': type({ 'errorcode?': 'string' }), 'faultString?': 'string' }),
})

export type ErrorModelSchema = typeof ErrorModelSchema.infer

export const DateRangeSchema = type({
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type DateRangeSchema = typeof DateRangeSchema.infer

export const AccurateProgrammeTimeSchema = DateRangeSchema

export type AccurateProgrammeTimeSchema = typeof AccurateProgrammeTimeSchema.infer

export const BroadcastTimeSchema = type(DateRangeSchema).and(
  type({
    'duration?': type('string').and(
      /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
    ),
    '+': 'delete',
  }),
)

export type BroadcastTimeSchema = typeof BroadcastTimeSchema.infer

export const AccurateTimeSchema = BroadcastTimeSchema

export type AccurateTimeSchema = typeof AccurateTimeSchema.infer

export const ActualStartSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ActualStartSchema = typeof ActualStartSchema.infer

export const AdvertisingAllowedSchema = type('string').and(/[a-z0-9_]+/)

export type AdvertisingAllowedSchema = typeof AdvertisingAllowedSchema.infer

export const AffectedBySchema = type({
  'filter?': type(
    type({
      description: 'string',
      'filter?': type(type({ description: 'string', name: 'string', '+': 'reject' })).array(),
      name: 'string',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type AffectedBySchema = typeof AffectedBySchema.infer

export const AlternateImagesMixinSchema = type({
  alternate_images: type({
    'alternate_image?': type(
      type({
        alternate_images: type({
          'alternate_image?': type(
            type({ 'href?': 'string', template_url: 'string', 'type?': 'string', '+': 'reject' }),
          ).array(),
          '+': 'reject',
        }),
        'href?': 'string',
        template_url: 'string',
        'type?': 'string',
        '+': 'reject',
      }),
    ).array(),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AlternateImagesMixinSchema = typeof AlternateImagesMixinSchema.infer

export const PidSchema = type('string').and(/([a-z0-9\.\-]+|.*PID.*)/)

export type PidSchema = typeof PidSchema.infer

export const TitleSchema = type('string')

export type TitleSchema = typeof TitleSchema.infer

export const ContainersTitleSchema = type('string')

export type ContainersTitleSchema = typeof ContainersTitleSchema.infer

export const PresentationTitleSchema = type('string')

export type PresentationTitleSchema = typeof PresentationTitleSchema.infer

export const AncestorTitlesSchema = type({
  'brand?': type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' }),
  'episode?': type({
    'brand?': type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' }),
    'containers_title?': ContainersTitleSchema,
    'episode?': type({
      'containers_title?': ContainersTitleSchema,
      pid: PidSchema,
      'presentation_title?': PresentationTitleSchema,
      'title?': TitleSchema,
      '+': 'reject',
    }),
    pid: PidSchema,
    'presentation_title?': PresentationTitleSchema,
    'series?': type(
      type(type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' })).array(),
    ).and(type('unknown[] <= 5')),
    'title?': TitleSchema,
    '+': 'reject',
  }),
  'series?': type(type(type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' })).array()).and(
    type('unknown[] <= 5'),
  ),
  '+': 'reject',
})

export type AncestorTitlesSchema = typeof AncestorTitlesSchema.infer

export const ReferenceAttributesSchema = type({
  href: 'string',
  result_type: 'string',
  '+': 'reject',
})

export type ReferenceAttributesSchema = typeof ReferenceAttributesSchema.infer

export const ReferenceSchema = type(ReferenceAttributesSchema).and(
  type({ 'href_deprecated?': 'boolean', 'result_type_deprecated?': 'boolean', '+': 'delete' }),
)

export type ReferenceSchema = typeof ReferenceSchema.infer

export const AncestorsSchema = ReferenceSchema

export type AncestorsSchema = typeof AncestorsSchema.infer

export const AncestorsTitlesSchema = type({
  'brand?': type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' }),
  'episode?': type({
    'brand?': type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' }),
    'containers_title?': ContainersTitleSchema,
    'episode?': type({
      'containers_title?': ContainersTitleSchema,
      pid: PidSchema,
      'presentation_title?': PresentationTitleSchema,
      'title?': TitleSchema,
      '+': 'reject',
    }),
    pid: PidSchema,
    'presentation_title?': PresentationTitleSchema,
    'series?': type(
      type(type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' })).array(),
    ).and(type('unknown[] <= 5')),
    'title?': TitleSchema,
    '+': 'reject',
  }),
  'series?': type(type(type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' })).array()).and(
    type('unknown[] <= 5'),
  ),
  '+': 'reject',
})

export type AncestorsTitlesSchema = typeof AncestorsTitlesSchema.infer

export const PidReferenceSchema = type({
  'href?': 'string',
  pid: PidSchema,
  'position?': 'number.integer',
  result_type: 'string',
  '+': 'reject',
})

export type PidReferenceSchema = typeof PidReferenceSchema.infer

export const MediaProfileGroupSchema = type({
  '#text?': 'string',
  'context?': 'string',
  'pid?': PidSchema,
  'platform?': 'string',
  'territory?': 'string',
  'transport?': 'string',
  '+': 'reject',
})

export type MediaProfileGroupSchema = typeof MediaProfileGroupSchema.infer

export const MediaProfileGroupsSchema = type({
  'media_profile_group?': type(MediaProfileGroupSchema).array(),
  '+': 'reject',
})

export type MediaProfileGroupsSchema = typeof MediaProfileGroupsSchema.infer

export const ServiceReferenceSchema = type({
  href: 'string',
  result_type: 'string',
  sid: 'string',
  '+': 'reject',
})

export type ServiceReferenceSchema = typeof ServiceReferenceSchema.infer

export const AvailabilityDebugSchema = type({
  availability_of: PidReferenceSchema,
  'media_profile_groups?': MediaProfileGroupsSchema,
  'service?': ServiceReferenceSchema,
  'territory?': 'string',
  '+': 'reject',
})

export type AvailabilityDebugSchema = typeof AvailabilityDebugSchema.infer

export const AvailabilityOfSchema = type({
  href: 'string',
  pid: PidSchema,
  result_type: 'string',
  'type?': 'string',
  '+': 'reject',
})

export type AvailabilityOfSchema = typeof AvailabilityOfSchema.infer

export const AvailabilityTypeSchema = type("'ondemand' | 'simulcast' | 'webcast'")

export type AvailabilityTypeSchema = typeof AvailabilityTypeSchema.infer

export const MediaSetSchema = type('string')

export type MediaSetSchema = typeof MediaSetSchema.infer

export const RevocationStatusSchema = type('string')

export type RevocationStatusSchema = typeof RevocationStatusSchema.infer

export const ScheduledTimeSchema = type({
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ScheduledTimeSchema = typeof ScheduledTimeSchema.infer

export const StatusSchema = type('string')

export type StatusSchema = typeof StatusSchema.infer

export const AvailabilitySchema = type({
  'accurate_programme_time?': DateRangeSchema,
  'actual_start?': ActualStartSchema,
  'availability-debug?': AvailabilityDebugSchema,
  'availability_of?': type(AvailabilityOfSchema).array(),
  availability_type: AvailabilityTypeSchema,
  'media_availability_time?': DateRangeSchema,
  'media_set?': type(MediaSetSchema).array(),
  'revocation_status?': RevocationStatusSchema,
  'scheduled_time?': ScheduledTimeSchema,
  status: StatusSchema,
  '+': 'reject',
})

export type AvailabilitySchema = typeof AvailabilitySchema.infer

export const AvailabilityMixinSchema = type({
  'availability?': type(
    type({
      status: StatusSchema,
      version_types: type({
        version_type: type(
          type(
            type({
              'end?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'id?': 'string',
              'start?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              version_type: type(
                type(
                  type({
                    'availability?': type(
                      type({
                        status: StatusSchema,
                        version_types: type({
                          version_type: type(
                            type(
                              type({
                                'end?': type(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                                'id?': 'string',
                                'start?': type(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                                version_type: type(
                                  type(
                                    type({
                                      'end?': type(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                      'id?': 'string',
                                      'start?': type(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                      '+': 'reject',
                                    }),
                                  ).array(),
                                ).and(type('unknown[] >= 1')),
                                '+': 'reject',
                              }),
                            ).array(),
                          ).and(type('unknown[] >= 1')),
                          '+': 'reject',
                        }),
                        '+': 'reject',
                      }),
                    ).array(),
                    'end?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'id?': 'string',
                    'start?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    '+': 'reject',
                  }),
                ).array(),
              ).and(type('unknown[] >= 1')),
              '+': 'reject',
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        '+': 'reject',
      }),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type AvailabilityMixinSchema = typeof AvailabilityMixinSchema.infer

export const AvailableMediaSetsSchema = type({
  'media_sets?': type({
    media_set: type(
      type(
        type({
          '#text?': 'string',
          'media_sets?': type({
            media_set: type(type(type({ '#text?': 'string', '+': 'reject' })).array()).and(
              type('unknown[] >= 1'),
            ),
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
    ).and(type('unknown[] >= 1')),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AvailableMediaSetsSchema = typeof AvailableMediaSetsSchema.infer

export const AvailableVersionsMediaSetsSchema = type({
  'media_sets?': type({
    media_set: type(
      type(
        type({
          'actual_start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          name: 'string',
          'territories?': type({
            'media_sets?': type({
              media_set: type(
                type(
                  type({
                    'actual_start?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    name: 'string',
                    'territories?': type({ 'territory?': 'string[]', '+': 'reject' }),
                    '+': 'reject',
                  }),
                ).array(),
              ).and(type('unknown[] >= 1')),
              '+': 'reject',
            }),
            'territory?': 'string[]',
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
    ).and(type('unknown[] >= 1')),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AvailableVersionsMediaSetsSchema = typeof AvailableVersionsMediaSetsSchema.infer

export const AvailableMixinsSchema = type({
  availabilities: type({
    availabilities: type({
      availability: type(
        type(
          type({
            'accurate_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'accurate_start?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            available_versions_media_sets: AvailableVersionsMediaSetsSchema,
            'media_availability_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'media_availability_start?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'payment_type?': 'string',
            'scheduled_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'scheduled_start?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'status?': 'string',
            'type?': 'string',
            '+': 'reject',
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
      'type?': 'string',
      '+': 'reject',
    }),
    availability: type(
      type(
        type({
          'accurate_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'accurate_start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          available_versions_media_sets: AvailableVersionsMediaSetsSchema,
          'media_availability_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'media_availability_start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'payment_type?': 'string',
          'scheduled_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'scheduled_start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'status?': 'string',
          'type?': 'string',
          '+': 'reject',
        }),
      ).array(),
    ).and(type('unknown[] >= 1')),
    'type?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AvailableMixinsSchema = typeof AvailableMixinsSchema.infer

export const WarningItemsSchema = type({
  'warning?': type(
    type({
      '#text?': 'string',
      'short_description?': 'string',
      'warning?': type(
        type({
          '#text?': 'string',
          'short_description?': 'string',
          'warning_code?': 'string',
          '+': 'reject',
        }),
      ).array(),
      'warning_code?': 'string',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type WarningItemsSchema = typeof WarningItemsSchema.infer

export const WarningTextsSchema = type({
  'warning_text?': type(
    type({
      '#text?': 'string',
      'length?': 'string',
      'warning_text?': type(
        type({ '#text?': 'string', 'length?': 'string', '+': 'reject' }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type WarningTextsSchema = typeof WarningTextsSchema.infer

export const GuidanceWarningsSchema = type({
  'warnings?': type({
    'warning_items?': WarningItemsSchema,
    'warning_texts?': WarningTextsSchema,
    'warnings?': type({
      'warning_items?': WarningItemsSchema,
      'warning_texts?': WarningTextsSchema,
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type GuidanceWarningsSchema = typeof GuidanceWarningsSchema.infer

export const AvailableVersionsElementSchema = type({
  'version?': type(
    type({
      'available_mixins?': AvailableMixinsSchema,
      'competition_warning?': 'boolean',
      'duration?': type('string').and(
        /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
      ),
      'guidance_warnings?': GuidanceWarningsSchema,
      'pid?': PidSchema,
      types: type(type(type({ 'type?': 'string[]', '+': 'reject' })).array()).and(
        type('unknown[] >= 1'),
      ),
      'version?': type(
        type({
          'available_mixins?': AvailableMixinsSchema,
          'competition_warning?': 'boolean',
          'duration?': type('string').and(
            /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
          ),
          'guidance_warnings?': GuidanceWarningsSchema,
          'pid?': PidSchema,
          types: type(type(type({ 'type?': 'string[]', '+': 'reject' })).array()).and(
            type('unknown[] >= 1'),
          ),
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type AvailableVersionsElementSchema = typeof AvailableVersionsElementSchema.infer

export const AvailableSimulcastsSchema = type({
  available: 'number.integer',
  available_versions_element: AvailableVersionsElementSchema,
  '+': 'reject',
})

export type AvailableSimulcastsSchema = typeof AvailableSimulcastsSchema.infer

export const AvailableVersionsSchema = type({
  available: 'number.integer',
  available_versions_element: AvailableVersionsElementSchema,
  '+': 'reject',
})

export type AvailableVersionsSchema = typeof AvailableVersionsSchema.infer

export const AvailableWebcastsSchema = type({
  available: 'number.integer',
  available_versions_element: AvailableVersionsElementSchema,
  '+': 'reject',
})

export type AvailableWebcastsSchema = typeof AvailableWebcastsSchema.infer

export const ContributionsMixinContributorNameSchema = type({
  name: type({
    'family?': 'string',
    'given?': 'string',
    name: type({
      'family?': 'string',
      'given?': 'string',
      'presentation?': 'string',
      'title?': 'string',
      '+': 'reject',
    }),
    'presentation?': 'string',
    'title?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ContributionsMixinContributorNameSchema =
  typeof ContributionsMixinContributorNameSchema.infer

export const TypeSchema = type('string')

export type TypeSchema = typeof TypeSchema.infer

export const ContributionsMixinContributorSchema = type({
  contributor: type({
    'contributions_mixin_contributor_name?': ContributionsMixinContributorNameSchema,
    contributor: type({
      'contributions_mixin_contributor_name?': ContributionsMixinContributorNameSchema,
      'href?': 'string',
      'type?': TypeSchema,
      '+': 'reject',
    }),
    'href?': 'string',
    'type?': TypeSchema,
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ContributionsMixinContributorSchema = typeof ContributionsMixinContributorSchema.infer

export const ContributionsMixinContributionSchema = type({
  contribution: type({
    'character_name?': 'string',
    contribution: type({
      'character_name?': 'string',
      'contributions_mixin_contributor?': ContributionsMixinContributorSchema,
      'credit_role?': type({ '#text?': 'string', 'id?': 'string', '+': 'reject' }),
      '+': 'reject',
    }),
    'contributions_mixin_contributor?': ContributionsMixinContributorSchema,
    'credit_role?': type({ '#text?': 'string', 'id?': 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ContributionsMixinContributionSchema = typeof ContributionsMixinContributionSchema.infer

export const ContributionsMixinSchema = type({
  contributions: type({
    contributions: type({
      'contributions_mixin_contribution?': type(ContributionsMixinContributionSchema).array(),
      'href?': 'string',
      '+': 'reject',
    }),
    'contributions_mixin_contribution?': type(ContributionsMixinContributionSchema).array(),
    'href?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ContributionsMixinSchema = typeof ContributionsMixinSchema.infer

export const EmbargoedSchema = type("'true' | 'false'")

export type EmbargoedSchema = typeof EmbargoedSchema.infer

export const ExpectedChildCountSchema = type('number.integer')

export type ExpectedChildCountSchema = typeof ExpectedChildCountSchema.infer

export const GenreSchema = type({
  '#text?': 'string',
  'id?': 'string',
  'type?': 'string',
  '+': 'reject',
})

export type GenreSchema = typeof GenreSchema.infer

export const GenreGroupSchema = type({
  genres: type({ 'genre?': type(GenreSchema).array(), '+': 'reject' }),
  'id?': 'string',
  'type?': 'string',
  '+': 'reject',
})

export type GenreGroupSchema = typeof GenreGroupSchema.infer

export const GenreGroupingsTypeSchema = type({
  'genre_group?': type(GenreGroupSchema).array(),
  '+': 'reject',
})

export type GenreGroupingsTypeSchema = typeof GenreGroupingsTypeSchema.infer

export const IdentifierSchema = type({
  '#text?': 'string',
  'authority?': 'string',
  'type?': 'string',
  '+': 'reject',
})

export type IdentifierSchema = typeof IdentifierSchema.infer

export const IdentifiersSchema = type({
  identifier: type(type(IdentifierSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
})

export type IdentifiersSchema = typeof IdentifiersSchema.infer

export const DeprecationAttributesSchema = type({
  deprecated: 'boolean',
  deprecated_since: type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  replaced_by: 'string',
  '+': 'reject',
})

export type DeprecationAttributesSchema = typeof DeprecationAttributesSchema.infer

export const ImageLinkSchema = type({
  image: type(DeprecationAttributesSchema).or(
    type({
      image: type({ 'pid?': PidSchema, template_url: 'string', '+': 'reject' }),
      'pid?': PidSchema,
      template_url: 'string',
    }),
  ),
  '+': 'reject',
})

export type ImageLinkSchema = typeof ImageLinkSchema.infer

export const ImagesMixinSchema = type({
  images: type({
    'image?': type({
      'href?': 'string',
      images: type({
        'image?': type({
          'href?': 'string',
          'inherited_from?': type({ 'href?': 'string', 'result_type?': 'string', '+': 'reject' }),
          template_url: 'string',
          'type?': 'string',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      'inherited_from?': type({ 'href?': 'string', 'result_type?': 'string', '+': 'reject' }),
      template_url: 'string',
      'type?': 'string',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ImagesMixinSchema = typeof ImagesMixinSchema.infer

export const IsEmbeddableSchema = type('boolean')

export type IsEmbeddableSchema = typeof IsEmbeddableSchema.infer

export const MidSchema = type('string')

export type MidSchema = typeof MidSchema.infer

export const MasterBrandLinkSchema = type({
  master_brand: type({
    href: 'string',
    master_brand: type({ href: 'string', mid: MidSchema, result_type: 'string', '+': 'reject' }),
    mid: MidSchema,
    result_type: 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type MasterBrandLinkSchema = typeof MasterBrandLinkSchema.infer

export const PreviousNextMixinSchema = type({
  previous_next: type({
    'next?': ReferenceSchema,
    'previous?': ReferenceSchema,
    previous_next: type({ 'next?': ReferenceSchema, 'previous?': ReferenceSchema, '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type PreviousNextMixinSchema = typeof PreviousNextMixinSchema.infer

export const FormatSchema = type({ '#text?': 'string', 'format_id?': 'string', '+': 'reject' })

export type FormatSchema = typeof FormatSchema.infer

export const ProgrammeFormatsSchema = type({
  format: type(type(FormatSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
})

export type ProgrammeFormatsSchema = typeof ProgrammeFormatsSchema.infer

export const ProgrammeTypeSchema = type({ value: 'string', '+': 'reject' })

export type ProgrammeTypeSchema = typeof ProgrammeTypeSchema.infer

export const IsExternalSchema = type('boolean')

export type IsExternalSchema = typeof IsExternalSchema.infer

export const PositionSchema = type('number.integer')

export type PositionSchema = typeof PositionSchema.infer

export const LongSchema = type('string')

export type LongSchema = typeof LongSchema.infer

export const MediumSchema = type('string')

export type MediumSchema = typeof MediumSchema.infer

export const ShortSchema = type('string')

export type ShortSchema = typeof ShortSchema.infer

export const SynopsesSchema = type({
  'long?': LongSchema,
  'medium?': MediumSchema,
  'short?': ShortSchema,
  '+': 'reject',
})

export type SynopsesSchema = typeof SynopsesSchema.infer

export const UriSchema = type('string')

export type UriSchema = typeof UriSchema.infer

export const RelatedLinkSchema = type({
  'availability?': type({
    'end?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'start?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    '+': 'reject',
  }),
  'is_external?': IsExternalSchema,
  pid: PidSchema,
  'position?': PositionSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  'type?': TypeSchema,
  'uri?': UriSchema,
  '+': 'reject',
})

export type RelatedLinkSchema = typeof RelatedLinkSchema.infer

export const RelatedLinksSchema = type({
  'related_link?': type(RelatedLinkSchema).array(),
  '+': 'reject',
})

export type RelatedLinksSchema = typeof RelatedLinksSchema.infer

export const ReleaseDateGroupSchema = type({
  'release_date?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'release_year?': type('string').and(/[0-9]{4}/),
  'release_year_month?': type('string').and(/[0-9]{4}-[0-9]{2}/),
  '+': 'reject',
})

export type ReleaseDateGroupSchema = typeof ReleaseDateGroupSchema.infer

export const UpdatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type UpdatedTimeSchema = typeof UpdatedTimeSchema.infer

export const BrandSchema = type({
  'alternate_images_mixin?': AlternateImagesMixinSchema,
  'availability_mixin?': AvailabilityMixinSchema,
  'contributions_mixin?': ContributionsMixinSchema,
  embargoed: EmbargoedSchema,
  'expected_child_count?': ExpectedChildCountSchema,
  'franchises?': ReferenceSchema,
  'genre_groupings?': GenreGroupingsTypeSchema,
  'identifiers?': IdentifiersSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'is_embeddable?': IsEmbeddableSchema,
  'items_for?': ReferenceSchema,
  'master_brand_link?': MasterBrandLinkSchema,
  partner: PidSchema,
  pid: PidSchema,
  'previous_next_mixin?': PreviousNextMixinSchema,
  'programme_formats?': ProgrammeFormatsSchema,
  'programme_type?': ProgrammeTypeSchema,
  'related_links?': RelatedLinksSchema,
  'release_date_group?': ReleaseDateGroupSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  updated_time: UpdatedTimeSchema,
  'uri?': UriSchema,
  '+': 'reject',
})

export type BrandSchema = typeof BrandSchema.infer

export const IdSchema = type({
  '#text?': 'string',
  'authority?': 'string',
  'type?': 'string',
  '+': 'reject',
})

export type IdSchema = typeof IdSchema.infer

export const IdsSchema = type({
  id: type(type(IdSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
})

export type IdsSchema = typeof IdsSchema.infer

export const IsAudioDescribedSchema = type('boolean')

export type IsAudioDescribedSchema = typeof IsAudioDescribedSchema.infer

export const IsBlankedSchema = type('boolean')

export type IsBlankedSchema = typeof IsBlankedSchema.infer

export const IsCriticalSchema = type('boolean')

export type IsCriticalSchema = typeof IsCriticalSchema.infer

export const IsRepeatSchema = type('boolean')

export type IsRepeatSchema = typeof IsRepeatSchema.infer

export const IsSimulcastSchema = type('boolean')

export type IsSimulcastSchema = typeof IsSimulcastSchema.infer

export const TxTimeSchema = type({
  'credits_showing?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type TxTimeSchema = typeof TxTimeSchema.infer

export const BroadcastSchema = type({
  'ancestor_titles?': AncestorTitlesSchema,
  'ancestors_titles?': AncestorsTitlesSchema,
  'broadcast_of?': type(PidReferenceSchema).array(),
  'identifiers?': IdentifiersSchema,
  'ids?': IdsSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'is_audio_described?': IsAudioDescribedSchema,
  'is_blanked?': IsBlankedSchema,
  'is_critical?': IsCriticalSchema,
  'is_repeat?': IsRepeatSchema,
  'is_simulcast?': IsSimulcastSchema,
  partner: PidSchema,
  pid: PidSchema,
  'published_time?': BroadcastTimeSchema,
  'service?': ServiceReferenceSchema,
  'tx_time?': TxTimeSchema,
  'updated_time?': UpdatedTimeSchema,
  '+': 'reject',
})

export type BroadcastSchema = typeof BroadcastSchema.infer

export const BroadcastOfSchema = PidReferenceSchema

export type BroadcastOfSchema = typeof BroadcastOfSchema.infer

export const SidSchema = type('string').and(/[a-z0-9A-Z_\.\-]+/)

export type SidSchema = typeof SidSchema.infer

export const BroadcasterSchema = type({
  href: 'string',
  result_type: 'string',
  sid: SidSchema,
  '+': 'reject',
})

export type BroadcasterSchema = typeof BroadcasterSchema.infer

export const CaptionSchema = type('string')

export type CaptionSchema = typeof CaptionSchema.infer

export const CatalogueNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type CatalogueNumberSchema = typeof CatalogueNumberSchema.infer

export const MusicCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))

export type MusicCodeSchema = typeof MusicCodeSchema.infer

export const OffsetInSchema = type({
  href: 'string',
  'offset?': 'number.integer',
  'position?': 'number',
  programme: PidSchema,
  version: PidSchema,
  '+': 'reject',
})

export type OffsetInSchema = typeof OffsetInSchema.infer

export const OffsetsSchema = type({ 'offset_in?': type(OffsetInSchema).array(), '+': 'reject' })

export type OffsetsSchema = typeof OffsetsSchema.infer

export const PlayedInLinksSchema = type({
  'played_in?': type({
    'href?': 'string',
    'played_in?': type({ 'href?': 'string', 'result_type?': 'string', '+': 'reject' }),
    'result_type?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type PlayedInLinksSchema = typeof PlayedInLinksSchema.infer

export const PlayEventSchema = type({
  'offset?': 'number.integer',
  pid: PidSchema,
  'played_in_links?': type(PlayedInLinksSchema).array(),
  'position?': 'number',
  'synopses?': SynopsesSchema,
  'title?': 'string',
  '+': 'reject',
})

export type PlayEventSchema = typeof PlayEventSchema.infer

export const PlayEventsSchema = type({
  'play_event?': type(PlayEventSchema).array(),
  '+': 'reject',
})

export type PlayEventsSchema = typeof PlayEventsSchema.infer

export const PublisherSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type PublisherSchema = typeof PublisherSchema.infer

export const RecordLabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type RecordLabelSchema = typeof RecordLabelSchema.infer

export const RecordingDateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type RecordingDateSchema = typeof RecordingDateSchema.infer

export const ReleaseTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ReleaseTitleSchema = typeof ReleaseTitleSchema.infer

export const SnippetUrlSchema = type('string')

export type SnippetUrlSchema = typeof SnippetUrlSchema.infer

export const SourceMediaSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type SourceMediaSchema = typeof SourceMediaSchema.infer

export const TrackNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))

export type TrackNumberSchema = typeof TrackNumberSchema.infer

export const TrackSideSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))

export type TrackSideSchema = typeof TrackSideSchema.infer

export const ItemSchema = type({
  'catalogue_number?': CatalogueNumberSchema,
  'contributions_mixin?': ContributionsMixinSchema,
  'duration?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'identifiers?': IdentifiersSchema,
  'ids?': IdsSchema,
  'images_mixin?': ImagesMixinSchema,
  'item_of?': ReferenceSchema,
  'music_code?': MusicCodeSchema,
  'offsets?': OffsetsSchema,
  partner: PidSchema,
  pid: PidSchema,
  'play_events?': PlayEventsSchema,
  'publisher?': PublisherSchema,
  'record_label?': RecordLabelSchema,
  'recording_date?': RecordingDateSchema,
  'release_title?': ReleaseTitleSchema,
  'snippet_url?': SnippetUrlSchema,
  'source_media?': SourceMediaSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  'track_number?': TrackNumberSchema,
  'track_side?': TrackSideSchema,
  'type?': 'string',
  'updated_time?': UpdatedTimeSchema,
  '+': 'reject',
})

export type ItemSchema = typeof ItemSchema.infer

export const ChapterSchema = ItemSchema

export type ChapterSchema = typeof ChapterSchema.infer

export const DeprecatedReferenceElementSchema = type(ReferenceAttributesSchema).and(
  DeprecationAttributesSchema,
)

export type DeprecatedReferenceElementSchema = typeof DeprecatedReferenceElementSchema.infer

export const GenreGroupsTypeSchema = type(DeprecatedReferenceElementSchema).and(
  type({ 'genre_group?': type(GenreGroupSchema).array(), '+': 'delete' }),
)

export type GenreGroupsTypeSchema = typeof GenreGroupsTypeSchema.infer

export const MediaTypeSchema = type("'Video' | 'Audio'")

export type MediaTypeSchema = typeof MediaTypeSchema.infer

export const OriginalVersionDurationSchema = type({
  'version?': type({
    'duration?': type('string').and(
      /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
    ),
    href: 'string',
    pid: PidSchema,
    'version?': type({
      'duration?': type('string').and(
        /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
      ),
      href: 'string',
      pid: PidSchema,
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type OriginalVersionDurationSchema = typeof OriginalVersionDurationSchema.infer

export const VersionAvailabilitySchema = type({
  availability: type({
    availability: type({
      'availability_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'availability_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      available_media_sets: AvailableMediaSetsSchema,
      'status?': 'string',
      '+': 'reject',
    }),
    'availability_end?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'availability_start?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    available_media_sets: AvailableMediaSetsSchema,
    'status?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type VersionAvailabilitySchema = typeof VersionAvailabilitySchema.infer

export const VersionAvailabilityMixinSchema = type({
  'version?': type(
    type({
      'availabilities?': type(
        type({
          version_availability: type(type(VersionAvailabilitySchema).array()).and(
            type('unknown[] >= 1'),
          ),
          '+': 'reject',
        }),
      ).array(),
      'competition_warning?': 'string',
      'duration?': type('string').and(
        /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
      ),
      'guidance_warnings?': GuidanceWarningsSchema,
      'pid?': PidSchema,
      types: type(type(type({ 'type?': 'string[]', '+': 'reject' })).array()).and(
        type('unknown[] >= 1'),
      ),
      'version?': type(
        type({
          'availabilities?': type(
            type({
              version_availability: type(type(VersionAvailabilitySchema).array()).and(
                type('unknown[] >= 1'),
              ),
              '+': 'reject',
            }),
          ).array(),
          'competition_warning?': 'string',
          'duration?': type('string').and(
            /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
          ),
          'guidance_warnings?': GuidanceWarningsSchema,
          'pid?': PidSchema,
          types: type(type(type({ 'type?': 'string[]', '+': 'reject' })).array()).and(
            type('unknown[] >= 1'),
          ),
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type VersionAvailabilityMixinSchema = typeof VersionAvailabilityMixinSchema.infer

export const VersionsSchema = type({
  available: 'number.integer',
  version_availability_mixin: VersionAvailabilityMixinSchema,
  '+': 'reject',
})

export type VersionsSchema = typeof VersionsSchema.infer

export const VersionsMixinSchema = type({
  'available_simulcasts?': AvailableSimulcastsSchema,
  'available_versions?': AvailableVersionsSchema,
  'available_webcasts?': AvailableWebcastsSchema,
  'versions?': type(VersionsSchema).array(),
  '+': 'reject',
})

export type VersionsMixinSchema = typeof VersionsMixinSchema.infer

export const ClipSchema = type({
  advertising_allowed: AdvertisingAllowedSchema,
  'alternate_images_mixin?': AlternateImagesMixinSchema,
  'ancestor_titles?': AncestorTitlesSchema,
  'ancestors?': ReferenceSchema,
  'ancestors_titles?': AncestorsTitlesSchema,
  'availability_mixin?': AvailabilityMixinSchema,
  'caption?': CaptionSchema,
  'clip_of?': PidReferenceSchema,
  'contributions_mixin?': ContributionsMixinSchema,
  embargoed: EmbargoedSchema,
  'genre_groupings?': GenreGroupingsTypeSchema,
  'genre_groups?': GenreGroupsTypeSchema,
  'identifiers?': IdentifiersSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'is_embeddable?': IsEmbeddableSchema,
  'items_for?': ReferenceSchema,
  'master_brand_link?': MasterBrandLinkSchema,
  'media_type?': MediaTypeSchema,
  'original_version_duration?': OriginalVersionDurationSchema,
  partner: PidSchema,
  pid: PidSchema,
  'previous_next_mixin?': PreviousNextMixinSchema,
  'programme_formats?': ProgrammeFormatsSchema,
  'related_links?': RelatedLinksSchema,
  'release_date_group?': ReleaseDateGroupSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  updated_time: UpdatedTimeSchema,
  'uri?': UriSchema,
  'versions_mixin?': VersionsMixinSchema,
  '+': 'reject',
})

export type ClipSchema = typeof ClipSchema.infer

export const ClipOfSchema = PidReferenceSchema

export type ClipOfSchema = typeof ClipOfSchema.infer

export const CodeSchema = type('string')

export type CodeSchema = typeof CodeSchema.infer

export const ForProgrammeSchema = type({ 'href?': 'string', '+': 'reject' })

export type ForProgrammeSchema = typeof ForProgrammeSchema.infer

export const ForProgrammesSchema = type({
  'for_programme?': type(ForProgrammeSchema).array(),
  '+': 'reject',
})

export type ForProgrammesSchema = typeof ForProgrammesSchema.infer

export const ScheduledSchema = type({
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ScheduledSchema = typeof ScheduledSchema.infer

export const UrlKeySchema = type('string')

export type UrlKeySchema = typeof UrlKeySchema.infer

export const GroupBodySchema = type({
  'alternate_images_mixin?': AlternateImagesMixinSchema,
  embargoed: EmbargoedSchema,
  'for_programmes?': ForProgrammesSchema,
  'identifiers?': IdentifiersSchema,
  'ids?': IdsSchema,
  'images_mixin?': ImagesMixinSchema,
  'master_brand_link?': MasterBrandLinkSchema,
  partner: PidSchema,
  pid: PidSchema,
  'related_links?': RelatedLinksSchema,
  'scheduled?': ScheduledSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  updated_time: UpdatedTimeSchema,
  'url_key?': UrlKeySchema,
  '+': 'reject',
})

export type GroupBodySchema = typeof GroupBodySchema.infer

export const CollectionSchema = GroupBodySchema

export type CollectionSchema = typeof CollectionSchema.infer

export const CompetitionWarningSchema = type('boolean')

export type CompetitionWarningSchema = typeof CompetitionWarningSchema.infer

export const ContextSchema = type({
  'cascades_to_descendants?': 'boolean',
  'href?': 'string',
  pid: PidSchema,
  result_type: 'string',
  '+': 'reject',
})

export type ContextSchema = typeof ContextSchema.infer

export const ContributorNameSchema = type({
  name: type({
    'family?': 'string',
    'given?': 'string',
    'lang?': 'string',
    name: type({
      'family?': 'string',
      'given?': 'string',
      'lang?': 'string',
      'presentation?': 'string',
      'title?': 'string',
      '+': 'reject',
    }),
    'presentation?': 'string',
    'title?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ContributorNameSchema = typeof ContributorNameSchema.infer

export const ContributorToSchema = type({ href: 'string', result_type: 'string', '+': 'reject' })

export type ContributorToSchema = typeof ContributorToSchema.infer

export const DisambiguationSchema = type('string')

export type DisambiguationSchema = typeof DisambiguationSchema.infer

export const ContributorSchema = type({
  'contributor_name?': ContributorNameSchema,
  'contributor_to?': type(ContributorToSchema).array(),
  'disambiguation?': DisambiguationSchema,
  'href?': 'string',
  'identifiers?': IdentifiersSchema,
  'ids?': IdsSchema,
  partner: PidSchema,
  pid: PidSchema,
  'type?': TypeSchema,
  '+': 'reject',
})

export type ContributorSchema = typeof ContributorSchema.infer

export const CreditsTimeSchema = type({
  'squeeze_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'squeeze_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type CreditsTimeSchema = typeof CreditsTimeSchema.infer

export const DatumSchema = type('string')

export type DatumSchema = typeof DatumSchema.infer

export const DataSchema = type({ 'datum?': DatumSchema, '+': 'reject' })

export type DataSchema = typeof DataSchema.infer

export const DateRange2Schema = DateRangeSchema

export type DateRange2Schema = typeof DateRange2Schema.infer

export const DependencyOnSchema = type({ 'filter?': 'string', 'value?': 'string', '+': 'reject' })

export type DependencyOnSchema = typeof DependencyOnSchema.infer

export const DeprecatedSchema = type({
  deprecated_since: type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  name: 'string',
  'replaced_by?': 'string',
  'replacement_type?': 'string',
  type: 'string',
  '+': 'reject',
})

export type DeprecatedSchema = typeof DeprecatedSchema.infer

export const DeprecationsSchema = type({
  'deprecated?': type(DeprecatedSchema).array(),
  '+': 'reject',
})

export type DeprecationsSchema = typeof DeprecationsSchema.infer

export const DescriptionSchema = type('string')

export type DescriptionSchema = typeof DescriptionSchema.infer

export const DimensionsSchema = type({
  'height?': 'number.integer',
  'width?': 'number.integer',
  '+': 'reject',
})

export type DimensionsSchema = typeof DimensionsSchema.infer

export const EndSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type EndSchema = typeof EndSchema.infer

export const EndTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type EndTimeSchema = typeof EndTimeSchema.infer

export const HasGuidanceSchema = type('boolean')

export type HasGuidanceSchema = typeof HasGuidanceSchema.infer

export const IsStackedSchema = type('boolean')

export type IsStackedSchema = typeof IsStackedSchema.infer

export const EpisodeSchema = type({
  advertising_allowed: AdvertisingAllowedSchema,
  'alternate_images_mixin?': AlternateImagesMixinSchema,
  'ancestor_titles?': AncestorTitlesSchema,
  'ancestors?': ReferenceSchema,
  'ancestors_titles?': AncestorsTitlesSchema,
  'availability_mixin?': AvailabilityMixinSchema,
  'contributions_mixin?': ContributionsMixinSchema,
  embargoed: EmbargoedSchema,
  'episode_of?': PidReferenceSchema,
  'genre_groupings?': GenreGroupingsTypeSchema,
  'genre_groups?': GenreGroupsTypeSchema,
  'has_guidance?': HasGuidanceSchema,
  'identifiers?': IdentifiersSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'is_embeddable?': IsEmbeddableSchema,
  'is_stacked?': IsStackedSchema,
  'items_for?': ReferenceSchema,
  'master_brand_link?': MasterBrandLinkSchema,
  'media_type?': MediaTypeSchema,
  'original_version_duration?': OriginalVersionDurationSchema,
  partner: PidSchema,
  pid: PidSchema,
  'presentation_title?': PresentationTitleSchema,
  'previous_next_mixin?': PreviousNextMixinSchema,
  'programme_formats?': ProgrammeFormatsSchema,
  'programme_type?': ProgrammeTypeSchema,
  'related_links?': RelatedLinksSchema,
  'release_date_group?': ReleaseDateGroupSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  updated_time: UpdatedTimeSchema,
  'uri?': UriSchema,
  'versions_mixin?': VersionsMixinSchema,
  '+': 'reject',
})

export type EpisodeSchema = typeof EpisodeSchema.infer

export const EpisodeOfSchema = PidReferenceSchema

export type EpisodeOfSchema = typeof EpisodeOfSchema.infer

export const ErrorNameSchema = type('string')

export type ErrorNameSchema = typeof ErrorNameSchema.infer

export const ExprSchema = type('string')

export type ExprSchema = typeof ExprSchema.infer

export const FormatStringSchema = type('string')

export type FormatStringSchema = typeof FormatStringSchema.infer

export const MessageSchema = type('string')

export type MessageSchema = typeof MessageSchema.infer

export const RetryableSchema = type('boolean')

export type RetryableSchema = typeof RetryableSchema.infer

export const XqueryVersionSchema = type("'1.0-ml' | '0.9-ml' | '1.0' | 'XSLT'").describe(
  'The XQuery language version.',
)

export type XqueryVersionSchema = typeof XqueryVersionSchema.infer

export const ErrorSchema = type({
  code: CodeSchema,
  data: DataSchema,
  'error-name': ErrorNameSchema,
  expr: ExprSchema,
  'format-string': FormatStringSchema,
  message: MessageSchema,
  retryable: RetryableSchema,
  'xquery-version': XqueryVersionSchema,
  '+': 'reject',
})

export type ErrorSchema = typeof ErrorSchema.infer

export const ErrorsSchema = type({ 'error?': ErrorSchema, '+': 'reject' })

export type ErrorsSchema = typeof ErrorsSchema.infer

export const ReleaseStatusTypeSchema = type("'alpha' | 'beta' | 'supported' | 'deprecated'")

export type ReleaseStatusTypeSchema = typeof ReleaseStatusTypeSchema.infer

export const OptionSchema = type({
  'href?': 'string',
  'release_status?': ReleaseStatusTypeSchema,
  title: 'string',
  value: 'string',
  '+': 'reject',
})

export type OptionSchema = typeof OptionSchema.infer

export const ProhibitsSchema = type({
  'filter?': type(type({ name: 'string', '+': 'reject' })).array(),
  'mixin?': type(
    type({
      'filter?': type(type({ name: 'string', '+': 'reject' })).array(),
      'mixin?': type(type({ name: 'string', '+': 'reject' })).array(),
      name: 'string',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type ProhibitsSchema = typeof ProhibitsSchema.infer

export const FilterSchema = type({
  'default?': 'string',
  'depends_on?': 'string',
  'deprecated?': 'boolean',
  'deprecated_since?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'guaranteed_until?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'max_value?': 'number.integer',
  'min_value?': 'number.integer',
  'multiple_values?': 'boolean',
  name: 'string',
  'option?': type(OptionSchema).array(),
  'prefer?': 'string',
  'prohibits?': type(ProhibitsSchema).array(),
  'release_status?': ReleaseStatusTypeSchema,
  'replaced_by?': 'string',
  'required?': 'boolean',
  title: 'string',
  type: 'string',
  '+': 'reject',
})

export type FilterSchema = typeof FilterSchema.infer

export const UnstableFiltersSchema = type({ 'filter?': type(FilterSchema).array(), '+': 'reject' })

export type UnstableFiltersSchema = typeof UnstableFiltersSchema.infer

export const FiltersSchema = type({
  'filter?': type(FilterSchema).array(),
  'unstable_filters?': UnstableFiltersSchema,
  '+': 'reject',
})

export type FiltersSchema = typeof FiltersSchema.infer

export const MixinSchema = type({
  'affected_by?': type(AffectedBySchema).array(),
  'dependency_on?': type(DependencyOnSchema).array(),
  'depends_on?': 'string',
  'deprecated?': 'boolean',
  'deprecated_since?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'guaranteed_until?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'href?': 'string',
  name: 'string',
  'prohibits?': type(ProhibitsSchema).array(),
  'release_status?': ReleaseStatusTypeSchema,
  'replaced_by?': 'string',
  title: 'string',
  '+': 'reject',
})

export type MixinSchema = typeof MixinSchema.infer

export const UnstableMixinsSchema = type({ 'mixin?': type(MixinSchema).array(), '+': 'reject' })

export type UnstableMixinsSchema = typeof UnstableMixinsSchema.infer

export const MixinsSchema = type({
  'mixin?': type(MixinSchema).array(),
  'unstable_mixins?': UnstableMixinsSchema,
  '+': 'reject',
})

export type MixinsSchema = typeof MixinsSchema.infer

export const SortDirectionSchema = type({
  href: 'string',
  is_default: 'string',
  name: 'string',
  value: 'string',
  '+': 'reject',
})

export type SortDirectionSchema = typeof SortDirectionSchema.infer

export const SortSchema = type({
  'deprecated?': 'boolean',
  'deprecated_since?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'guaranteed_until?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'is_default?': 'string',
  name: 'string',
  'release_status?': ReleaseStatusTypeSchema,
  'replaced_by?': 'string',
  'sort_direction?': type(SortDirectionSchema).array(),
  title: 'string',
  '+': 'reject',
})

export type SortSchema = typeof SortSchema.infer

export const UnstableSortsSchema = type({ 'sort?': type(SortSchema).array(), '+': 'reject' })

export type UnstableSortsSchema = typeof UnstableSortsSchema.infer

export const SortsSchema = type({
  'sort?': type(SortSchema).array(),
  'unstable_sorts?': UnstableSortsSchema,
  '+': 'reject',
})

export type SortsSchema = typeof SortsSchema.infer

export const FeedSchema = type({
  'deprecations?': DeprecationsSchema,
  'filters?': FiltersSchema,
  href: 'string',
  'mixins?': MixinsSchema,
  name: 'string',
  rel: 'string',
  'release_status?': ReleaseStatusTypeSchema,
  'sorts?': SortsSchema,
  title: 'string',
  '+': 'reject',
})

export type FeedSchema = typeof FeedSchema.infer

export const FeedsSchema = type({
  'deployment_root?': 'string',
  'deprecations?': DeprecationsSchema,
  'feed?': type(FeedSchema).array(),
  '+': 'reject',
})

export type FeedsSchema = typeof FeedsSchema.infer

export const FocusPointSchema = type({
  'x?': 'number.integer',
  'y?': 'number.integer',
  '+': 'reject',
})

export type FocusPointSchema = typeof FocusPointSchema.infer

export const FranchiseSchema = GroupBodySchema

export type FranchiseSchema = typeof FranchiseSchema.infer

export const FranchisesSchema = ReferenceSchema

export type FranchisesSchema = typeof FranchisesSchema.infer

export const GallerySchema = GroupBodySchema

export type GallerySchema = typeof GallerySchema.infer

export const GenreGroupingsSchema = GenreGroupingsTypeSchema

export type GenreGroupingsSchema = typeof GenreGroupingsSchema.infer

export const GenreGroupsSchema = GenreGroupsTypeSchema

export type GenreGroupsSchema = typeof GenreGroupsSchema.infer

export const HighlightSchema = ItemSchema

export type HighlightSchema = typeof HighlightSchema.infer

export const SizeSchema = type({ 'units?': 'string', '+': 'reject' })

export type SizeSchema = typeof SizeSchema.infer

export const SourceAssetSchema = type({
  'dimensions?': DimensionsSchema,
  'focus_point?': FocusPointSchema,
  'mime_type?': 'string',
  'size?': SizeSchema,
  'uri?': 'string',
  '+': 'reject',
})

export type SourceAssetSchema = typeof SourceAssetSchema.infer

export const ImageSchema = type({
  'author?': 'string',
  embargoed: EmbargoedSchema,
  'identifiers?': IdentifiersSchema,
  partner: PidSchema,
  pid: PidSchema,
  'shoot_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'source_asset?': SourceAssetSchema,
  'synopses?': SynopsesSchema,
  'template_url?': 'string',
  'title?': TitleSchema,
  'type?': 'string',
  '+': 'reject',
})

export type ImageSchema = typeof ImageSchema.infer

export const IsConcreteSchema = type('boolean')

export type IsConcreteSchema = typeof IsConcreteSchema.infer

export const IsDownloadableSchema = type('boolean')

export type IsDownloadableSchema = typeof IsDownloadableSchema.infer

export const IsSignedSchema = type('boolean')

export type IsSignedSchema = typeof IsSignedSchema.infer

export const IsStreamableSchema = type('boolean')

export type IsStreamableSchema = typeof IsStreamableSchema.infer

export const ItemOfSchema = ReferenceSchema

export type ItemOfSchema = typeof ItemOfSchema.infer

export const ItemsForSchema = ReferenceSchema

export type ItemsForSchema = typeof ItemsForSchema.infer

export const NameSchema = type('string')

export type NameSchema = typeof NameSchema.infer

export const MasterBrandSchema = type({
  'colour?': 'string',
  'competition_warning?': type({ href: 'string', pid: PidSchema, '+': 'reject' }),
  'ident?': 'string',
  'identifiers?': IdentifiersSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'master_brand_date_range?': type({
    'end?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'start?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    '+': 'reject',
  }),
  mid: MidSchema,
  'name?': NameSchema,
  partner: PidSchema,
  'position?': PositionSchema,
  'synopses?': type({
    'long?': LongSchema,
    'medium?': MediumSchema,
    'short?': ShortSchema,
    '+': 'reject',
  }),
  'title?': TitleSchema,
  'url_key?': 'string',
  '+': 'reject',
})

export type MasterBrandSchema = typeof MasterBrandSchema.infer

export const MediaAvailabilityTimeSchema = DateRangeSchema

export type MediaAvailabilityTimeSchema = typeof MediaAvailabilityTimeSchema.infer

export const MusicSchema = ItemSchema

export type MusicSchema = typeof MusicSchema.infer

export const NextSchema = type({ href: 'string', '+': 'reject' })

export type NextSchema = typeof NextSchema.infer

export const PreviousSchema = type({ href: 'string', '+': 'reject' })

export type PreviousSchema = typeof PreviousSchema.infer

export const PaginationSchema = type({
  'next?': NextSchema,
  'previous?': PreviousSchema,
  '+': 'reject',
})

export type PaginationSchema = typeof PaginationSchema.infer

export const PrioritySchema = type('number.integer')

export type PrioritySchema = typeof PrioritySchema.infer

export const PromotedBySchema = type('string')

export type PromotedBySchema = typeof PromotedBySchema.infer

export const PromotedForSchema = type('string')

export type PromotedForSchema = typeof PromotedForSchema.infer

export const StartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type StartTimeSchema = typeof StartTimeSchema.infer

export const UrlSchema = type('string')

export type UrlSchema = typeof UrlSchema.infer

export const PromotionSchema = type({
  'context?': ContextSchema,
  'end_time?': EndTimeSchema,
  'identifiers?': IdentifiersSchema,
  partner: PidSchema,
  pid: PidSchema,
  'priority?': PrioritySchema,
  'promoted_by?': PromotedBySchema,
  'promoted_for?': PromotedForSchema,
  'promotion_of?': PidReferenceSchema,
  'related_links?': RelatedLinksSchema,
  'start_time?': StartTimeSchema,
  'status?': StatusSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  updated_time: UpdatedTimeSchema,
  'uri?': UriSchema,
  'url?': UrlSchema,
  '+': 'reject',
})

export type PromotionSchema = typeof PromotionSchema.infer

export const SeriesSchema = type({
  'alternate_images_mixin?': AlternateImagesMixinSchema,
  'ancestor_titles?': AncestorTitlesSchema,
  'ancestors?': ReferenceSchema,
  'ancestors_titles?': AncestorsTitlesSchema,
  'availability_mixin?': AvailabilityMixinSchema,
  'contributions_mixin?': ContributionsMixinSchema,
  embargoed: EmbargoedSchema,
  'expected_child_count?': ExpectedChildCountSchema,
  'genre_groupings?': GenreGroupingsTypeSchema,
  'identifiers?': IdentifiersSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'is_embeddable?': IsEmbeddableSchema,
  'items_for?': ReferenceSchema,
  'master_brand_link?': MasterBrandLinkSchema,
  partner: PidSchema,
  pid: PidSchema,
  'previous_next_mixin?': PreviousNextMixinSchema,
  'programme_formats?': ProgrammeFormatsSchema,
  'programme_type?': ProgrammeTypeSchema,
  'related_links?': RelatedLinksSchema,
  'release_date_group?': ReleaseDateGroupSchema,
  'series_of?': PidReferenceSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  updated_time: UpdatedTimeSchema,
  'uri?': UriSchema,
  '+': 'reject',
})

export type SeriesSchema = typeof SeriesSchema.infer

export const RegionSchema = type('string')

export type RegionSchema = typeof RegionSchema.infer

export const ServiceSchema = type({
  'date_range?': DateRangeSchema,
  'description?': DescriptionSchema,
  'identifiers?': IdentifiersSchema,
  'ids?': IdsSchema,
  'is_concrete?': IsConcreteSchema,
  'is_downloadable?': IsDownloadableSchema,
  'is_streamable?': IsStreamableSchema,
  'master_brand_link?': MasterBrandLinkSchema,
  'media_type?': MediaTypeSchema,
  'name?': NameSchema,
  partner: PidSchema,
  'region?': RegionSchema,
  sid: SidSchema,
  'type?': TypeSchema,
  'updated_time?': UpdatedTimeSchema,
  '+': 'reject',
})

export type ServiceSchema = typeof ServiceSchema.infer

export const TypesWithIdSchema = type({
  types: type({
    type: type(
      type(
        type({
          'id?': 'string',
          types: type({
            type: type(type(type({ 'id?': 'string', '+': 'reject' })).array()).and(
              type('unknown[] >= 1'),
            ),
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
    ).and(type('unknown[] >= 1')),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type TypesWithIdSchema = typeof TypesWithIdSchema.infer

export const VersionTypesWithIdSchema = type({
  version_types: type({
    version_type: type(
      type(
        type({
          'id?': 'string',
          version_types: type({
            version_type: type(type(type({ 'id?': 'string', '+': 'reject' })).array()).and(
              type('unknown[] >= 1'),
            ),
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
    ).and(type('unknown[] >= 1')),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type VersionTypesWithIdSchema = typeof VersionTypesWithIdSchema.infer

export const WarningSchema = type({
  '#text?': 'string',
  'short_description?': 'string',
  'warning_code?': 'string',
  '+': 'reject',
})

export type WarningSchema = typeof WarningSchema.infer

export const WarningTextSchema = type({ '#text?': 'string', 'length?': 'string', '+': 'reject' })

export type WarningTextSchema = typeof WarningTextSchema.infer

export const WarningsSchema = type({
  'warning?': type(WarningSchema).array(),
  'warning_text?': type(WarningTextSchema).array(),
  '+': 'reject',
})

export type WarningsSchema = typeof WarningsSchema.infer

export const VersionGroupSchema = type({
  version: type({
    'aspect_ratio?': 'string',
    'competition_warning?': CompetitionWarningSchema,
    'duration?': type('string').and(
      /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
    ),
    'identifiers?': IdentifiersSchema,
    'ids?': IdsSchema,
    pid: PidSchema,
    'types_with_id?': TypesWithIdSchema,
    updated_time: UpdatedTimeSchema,
    version: type({
      'aspect_ratio?': 'string',
      'competition_warning?': CompetitionWarningSchema,
      'duration?': type('string').and(
        /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
      ),
      'identifiers?': IdentifiersSchema,
      'ids?': IdsSchema,
      pid: PidSchema,
      'types_with_id?': TypesWithIdSchema,
      updated_time: UpdatedTimeSchema,
      'version_of?': PidReferenceSchema,
      'version_types_with_id?': VersionTypesWithIdSchema,
      'warnings?': WarningsSchema,
      '+': 'reject',
    }),
    'version_of?': PidReferenceSchema,
    'version_types_with_id?': VersionTypesWithIdSchema,
    'warnings?': WarningsSchema,
    '+': 'reject',
  }),
  '+': 'reject',
})

export type VersionGroupSchema = typeof VersionGroupSchema.infer

export const PublicationRightsSchema = type({
  '#text?': 'string',
  'context?': 'string',
  'platform?': 'string',
  'territory?': 'string',
  'transport?': 'string',
  '+': 'reject',
})

export type PublicationRightsSchema = typeof PublicationRightsSchema.infer

export const ScheduledPublicationRightsSchema = type({
  'publication_rights?': type(PublicationRightsSchema).array(),
  '+': 'reject',
})

export type ScheduledPublicationRightsSchema = typeof ScheduledPublicationRightsSchema.infer

export const WindowSchema = type({
  'accurate_programme_time?': DateRangeSchema,
  'ancestor_titles?': AncestorTitlesSchema,
  'ancestors_titles?': AncestorsTitlesSchema,
  'identifiers?': IdentifiersSchema,
  'ids?': IdsSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'media_availability_time?': DateRangeSchema,
  partner: PidSchema,
  pid: PidSchema,
  'scheduled_publication_rights?': ScheduledPublicationRightsSchema,
  'scheduled_time?': ScheduledTimeSchema,
  'service?': ServiceReferenceSchema,
  'updated_time?': UpdatedTimeSchema,
  'window_of?': type(PidReferenceSchema).array(),
  '+': 'reject',
})

export type WindowSchema = typeof WindowSchema.infer

export const ResultsSchema = type({
  'availability?': AvailabilitySchema,
  'brand?': BrandSchema,
  'broadcast?': BroadcastSchema,
  'chapter?': ItemSchema,
  'clip?': ClipSchema,
  'collection?': GroupBodySchema,
  'contributor?': ContributorSchema,
  'episode?': EpisodeSchema,
  'franchise?': GroupBodySchema,
  'gallery?': GroupBodySchema,
  'highlight?': ItemSchema,
  'image?': ImageSchema,
  'master_brand?': MasterBrandSchema,
  'more_than?': 'number.integer',
  'music?': ItemSchema,
  'other?': ItemSchema,
  page: 'number.integer',
  page_size: 'number.integer',
  'promotion?': PromotionSchema,
  'season?': GroupBodySchema,
  'series?': SeriesSchema,
  'service?': ServiceSchema,
  'speech?': ItemSchema,
  'total?': 'number.integer',
  'version_group?': VersionGroupSchema,
  'window?': WindowSchema,
  '+': 'reject',
})

export type ResultsSchema = typeof ResultsSchema.infer

export const NitroSchema = type({
  'deprecations?': DeprecationsSchema,
  'filters?': FiltersSchema,
  'mixins?': MixinsSchema,
  'pagination?': PaginationSchema,
  'results?': ResultsSchema,
  'sorts?': SortsSchema,
  '+': 'delete',
})

export type NitroSchema = typeof NitroSchema.infer

export const OtherSchema = ItemSchema

export type OtherSchema = typeof OtherSchema.infer

export const PartnerSchema = PidSchema

export type PartnerSchema = typeof PartnerSchema.infer

export const PromotionOfSchema = PidReferenceSchema

export type PromotionOfSchema = typeof PromotionOfSchema.infer

export const PublishedTimeSchema = BroadcastTimeSchema

export type PublishedTimeSchema = typeof PublishedTimeSchema.infer

export const ScheduleDateSchema = type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)

export type ScheduleDateSchema = typeof ScheduleDateSchema.infer

export const SeasonSchema = GroupBodySchema

export type SeasonSchema = typeof SeasonSchema.infer

export const SeriesOfSchema = PidReferenceSchema

export type SeriesOfSchema = typeof SeriesOfSchema.infer

export const SpeechSchema = ItemSchema

export type SpeechSchema = typeof SpeechSchema.infer

export const VersionOfSchema = PidReferenceSchema

export type VersionOfSchema = typeof VersionOfSchema.infer

export const WindowOfSchema = PidReferenceSchema

export type WindowOfSchema = typeof WindowOfSchema.infer
