import * as v from 'valibot'

export const ErrorModelSchema = v.partial(
  v.object({
    fault: v.partial(
      v.object({ detail: v.partial(v.object({ errorcode: v.string() })), faultString: v.string() }),
    ),
  }),
)

export type ErrorModelSchema = v.InferOutput<typeof ErrorModelSchema>

export const DateRangeSchema = v.partial(
  v.strictObject({
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type DateRangeSchema = v.InferOutput<typeof DateRangeSchema>

export const AccurateProgrammeTimeSchema = DateRangeSchema

export type AccurateProgrammeTimeSchema = v.InferOutput<typeof AccurateProgrammeTimeSchema>

export const BroadcastTimeSchema = v.intersect([
  DateRangeSchema,
  v.partial(
    v.looseObject({
      duration: v.pipe(
        v.string(),
        v.regex(
          /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
        ),
      ),
    }),
  ),
])

export type BroadcastTimeSchema = v.InferOutput<typeof BroadcastTimeSchema>

export const AccurateTimeSchema = BroadcastTimeSchema

export type AccurateTimeSchema = v.InferOutput<typeof AccurateTimeSchema>

export const ActualStartSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ActualStartSchema = v.InferOutput<typeof ActualStartSchema>

export const AdvertisingAllowedSchema = v.pipe(v.string(), v.regex(/[a-z0-9_]+/))

export type AdvertisingAllowedSchema = v.InferOutput<typeof AdvertisingAllowedSchema>

export const AffectedBySchema = v.partial(
  v.strictObject({
    filter: v.array(
      v.strictObject({
        description: v.string(),
        filter: v.optional(v.array(v.strictObject({ description: v.string(), name: v.string() }))),
        name: v.string(),
      }),
    ),
  }),
)

export type AffectedBySchema = v.InferOutput<typeof AffectedBySchema>

export const AlternateImagesMixinSchema = v.strictObject({
  alternate_images: v.partial(
    v.strictObject({
      alternate_image: v.array(
        v.strictObject({
          alternate_images: v.partial(
            v.strictObject({
              alternate_image: v.array(
                v.strictObject({
                  href: v.optional(v.string()),
                  template_url: v.string(),
                  type: v.optional(v.string()),
                }),
              ),
            }),
          ),
          href: v.optional(v.string()),
          template_url: v.string(),
          type: v.optional(v.string()),
        }),
      ),
    }),
  ),
})

export type AlternateImagesMixinSchema = v.InferOutput<typeof AlternateImagesMixinSchema>

export const PidSchema = v.pipe(v.string(), v.regex(/([a-z0-9\.\-]+|.*PID.*)/))

export type PidSchema = v.InferOutput<typeof PidSchema>

export const TitleSchema = v.string()

export type TitleSchema = v.InferOutput<typeof TitleSchema>

export const ContainersTitleSchema = v.string()

export type ContainersTitleSchema = v.InferOutput<typeof ContainersTitleSchema>

export const PresentationTitleSchema = v.string()

export type PresentationTitleSchema = v.InferOutput<typeof PresentationTitleSchema>

export const AncestorTitlesSchema = v.partial(
  v.strictObject({
    brand: v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) }),
    episode: v.strictObject({
      brand: v.optional(v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) })),
      containers_title: v.optional(ContainersTitleSchema),
      episode: v.optional(
        v.strictObject({
          containers_title: v.optional(ContainersTitleSchema),
          pid: PidSchema,
          presentation_title: v.optional(PresentationTitleSchema),
          title: v.optional(TitleSchema),
        }),
      ),
      pid: PidSchema,
      presentation_title: v.optional(PresentationTitleSchema),
      series: v.optional(
        v.pipe(
          v.array(v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) })),
          v.maxLength(5),
        ),
      ),
      title: v.optional(TitleSchema),
    }),
    series: v.pipe(
      v.array(v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) })),
      v.maxLength(5),
    ),
  }),
)

export type AncestorTitlesSchema = v.InferOutput<typeof AncestorTitlesSchema>

export const ReferenceAttributesSchema = v.strictObject({
  href: v.string(),
  result_type: v.string(),
})

export type ReferenceAttributesSchema = v.InferOutput<typeof ReferenceAttributesSchema>

export const ReferenceSchema = v.intersect([
  ReferenceAttributesSchema,
  v.partial(v.looseObject({ href_deprecated: v.boolean(), result_type_deprecated: v.boolean() })),
])

export type ReferenceSchema = v.InferOutput<typeof ReferenceSchema>

export const AncestorsSchema = ReferenceSchema

export type AncestorsSchema = v.InferOutput<typeof AncestorsSchema>

export const AncestorsTitlesSchema = v.partial(
  v.strictObject({
    brand: v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) }),
    episode: v.strictObject({
      brand: v.optional(v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) })),
      containers_title: v.optional(ContainersTitleSchema),
      episode: v.optional(
        v.strictObject({
          containers_title: v.optional(ContainersTitleSchema),
          pid: PidSchema,
          presentation_title: v.optional(PresentationTitleSchema),
          title: v.optional(TitleSchema),
        }),
      ),
      pid: PidSchema,
      presentation_title: v.optional(PresentationTitleSchema),
      series: v.optional(
        v.pipe(
          v.array(v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) })),
          v.maxLength(5),
        ),
      ),
      title: v.optional(TitleSchema),
    }),
    series: v.pipe(
      v.array(v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) })),
      v.maxLength(5),
    ),
  }),
)

export type AncestorsTitlesSchema = v.InferOutput<typeof AncestorsTitlesSchema>

export const PidReferenceSchema = v.strictObject({
  href: v.optional(v.string()),
  pid: PidSchema,
  position: v.optional(v.pipe(v.number(), v.integer())),
  result_type: v.string(),
})

export type PidReferenceSchema = v.InferOutput<typeof PidReferenceSchema>

export const MediaProfileGroupSchema = v.partial(
  v.strictObject({
    '#text': v.string(),
    context: v.string(),
    pid: PidSchema,
    platform: v.string(),
    territory: v.string(),
    transport: v.string(),
  }),
)

export type MediaProfileGroupSchema = v.InferOutput<typeof MediaProfileGroupSchema>

export const MediaProfileGroupsSchema = v.partial(
  v.strictObject({ media_profile_group: v.array(MediaProfileGroupSchema) }),
)

export type MediaProfileGroupsSchema = v.InferOutput<typeof MediaProfileGroupsSchema>

export const ServiceReferenceSchema = v.strictObject({
  href: v.string(),
  result_type: v.string(),
  sid: v.string(),
})

export type ServiceReferenceSchema = v.InferOutput<typeof ServiceReferenceSchema>

export const AvailabilityDebugSchema = v.strictObject({
  availability_of: PidReferenceSchema,
  media_profile_groups: v.optional(MediaProfileGroupsSchema),
  service: v.optional(ServiceReferenceSchema),
  territory: v.optional(v.string()),
})

export type AvailabilityDebugSchema = v.InferOutput<typeof AvailabilityDebugSchema>

export const AvailabilityOfSchema = v.strictObject({
  href: v.string(),
  pid: PidSchema,
  result_type: v.string(),
  type: v.optional(v.string()),
})

export type AvailabilityOfSchema = v.InferOutput<typeof AvailabilityOfSchema>

export const AvailabilityTypeSchema = v.picklist(['ondemand', 'simulcast', 'webcast'])

export type AvailabilityTypeSchema = v.InferOutput<typeof AvailabilityTypeSchema>

export const MediaSetSchema = v.string()

export type MediaSetSchema = v.InferOutput<typeof MediaSetSchema>

export const RevocationStatusSchema = v.string()

export type RevocationStatusSchema = v.InferOutput<typeof RevocationStatusSchema>

export const ScheduledTimeSchema = v.partial(
  v.strictObject({
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ScheduledTimeSchema = v.InferOutput<typeof ScheduledTimeSchema>

export const StatusSchema = v.string()

export type StatusSchema = v.InferOutput<typeof StatusSchema>

export const AvailabilitySchema = v.strictObject({
  accurate_programme_time: v.optional(DateRangeSchema),
  actual_start: v.optional(ActualStartSchema),
  'availability-debug': v.optional(AvailabilityDebugSchema),
  availability_of: v.optional(v.array(AvailabilityOfSchema)),
  availability_type: AvailabilityTypeSchema,
  media_availability_time: v.optional(DateRangeSchema),
  media_set: v.optional(v.array(MediaSetSchema)),
  revocation_status: v.optional(RevocationStatusSchema),
  scheduled_time: v.optional(ScheduledTimeSchema),
  status: StatusSchema,
})

export type AvailabilitySchema = v.InferOutput<typeof AvailabilitySchema>

export const AvailabilityMixinSchema = v.partial(
  v.strictObject({
    availability: v.array(
      v.strictObject({
        status: StatusSchema,
        version_types: v.strictObject({
          version_type: v.pipe(
            v.array(
              v.strictObject({
                end: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                id: v.optional(v.string()),
                start: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                version_type: v.pipe(
                  v.array(
                    v.partial(
                      v.strictObject({
                        availability: v.array(
                          v.strictObject({
                            status: StatusSchema,
                            version_types: v.strictObject({
                              version_type: v.pipe(
                                v.array(
                                  v.strictObject({
                                    end: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                    ),
                                    id: v.optional(v.string()),
                                    start: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                    ),
                                    version_type: v.pipe(
                                      v.array(
                                        v.partial(
                                          v.strictObject({
                                            end: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                              ),
                                            ),
                                            id: v.string(),
                                            start: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                              ),
                                            ),
                                          }),
                                        ),
                                      ),
                                      v.minLength(1),
                                    ),
                                  }),
                                ),
                                v.minLength(1),
                              ),
                            }),
                          }),
                        ),
                        end: v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        id: v.string(),
                        start: v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.minLength(1),
                ),
              }),
            ),
            v.minLength(1),
          ),
        }),
      }),
    ),
  }),
)

export type AvailabilityMixinSchema = v.InferOutput<typeof AvailabilityMixinSchema>

export const AvailableMediaSetsSchema = v.partial(
  v.strictObject({
    media_sets: v.strictObject({
      media_set: v.pipe(
        v.array(
          v.partial(
            v.strictObject({
              '#text': v.string(),
              media_sets: v.strictObject({
                media_set: v.pipe(
                  v.array(v.partial(v.strictObject({ '#text': v.string() }))),
                  v.minLength(1),
                ),
              }),
            }),
          ),
        ),
        v.minLength(1),
      ),
    }),
  }),
)

export type AvailableMediaSetsSchema = v.InferOutput<typeof AvailableMediaSetsSchema>

export const AvailableVersionsMediaSetsSchema = v.partial(
  v.strictObject({
    media_sets: v.strictObject({
      media_set: v.pipe(
        v.array(
          v.strictObject({
            actual_start: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            name: v.string(),
            territories: v.optional(
              v.partial(
                v.strictObject({
                  media_sets: v.strictObject({
                    media_set: v.pipe(
                      v.array(
                        v.strictObject({
                          actual_start: v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          name: v.string(),
                          territories: v.optional(
                            v.partial(v.strictObject({ territory: v.array(v.string()) })),
                          ),
                        }),
                      ),
                      v.minLength(1),
                    ),
                  }),
                  territory: v.array(v.string()),
                }),
              ),
            ),
          }),
        ),
        v.minLength(1),
      ),
    }),
  }),
)

export type AvailableVersionsMediaSetsSchema = v.InferOutput<
  typeof AvailableVersionsMediaSetsSchema
>

export const AvailableMixinsSchema = v.strictObject({
  availabilities: v.strictObject({
    availabilities: v.strictObject({
      availability: v.pipe(
        v.array(
          v.strictObject({
            accurate_end: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            accurate_start: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            available_versions_media_sets: AvailableVersionsMediaSetsSchema,
            media_availability_end: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            media_availability_start: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            payment_type: v.optional(v.string()),
            scheduled_end: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            scheduled_start: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            status: v.optional(v.string()),
            type: v.optional(v.string()),
          }),
        ),
        v.minLength(1),
      ),
      type: v.optional(v.string()),
    }),
    availability: v.pipe(
      v.array(
        v.strictObject({
          accurate_end: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          accurate_start: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          available_versions_media_sets: AvailableVersionsMediaSetsSchema,
          media_availability_end: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          media_availability_start: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          payment_type: v.optional(v.string()),
          scheduled_end: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          scheduled_start: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: v.optional(v.string()),
          type: v.optional(v.string()),
        }),
      ),
      v.minLength(1),
    ),
    type: v.optional(v.string()),
  }),
})

export type AvailableMixinsSchema = v.InferOutput<typeof AvailableMixinsSchema>

export const WarningItemsSchema = v.partial(
  v.strictObject({
    warning: v.array(
      v.partial(
        v.strictObject({
          '#text': v.string(),
          short_description: v.string(),
          warning: v.array(
            v.partial(
              v.strictObject({
                '#text': v.string(),
                short_description: v.string(),
                warning_code: v.string(),
              }),
            ),
          ),
          warning_code: v.string(),
        }),
      ),
    ),
  }),
)

export type WarningItemsSchema = v.InferOutput<typeof WarningItemsSchema>

export const WarningTextsSchema = v.partial(
  v.strictObject({
    warning_text: v.array(
      v.partial(
        v.strictObject({
          '#text': v.string(),
          length: v.string(),
          warning_text: v.array(
            v.partial(v.strictObject({ '#text': v.string(), length: v.string() })),
          ),
        }),
      ),
    ),
  }),
)

export type WarningTextsSchema = v.InferOutput<typeof WarningTextsSchema>

export const GuidanceWarningsSchema = v.partial(
  v.strictObject({
    warnings: v.partial(
      v.strictObject({
        warning_items: WarningItemsSchema,
        warning_texts: WarningTextsSchema,
        warnings: v.partial(
          v.strictObject({ warning_items: WarningItemsSchema, warning_texts: WarningTextsSchema }),
        ),
      }),
    ),
  }),
)

export type GuidanceWarningsSchema = v.InferOutput<typeof GuidanceWarningsSchema>

export const AvailableVersionsElementSchema = v.partial(
  v.strictObject({
    version: v.array(
      v.strictObject({
        available_mixins: v.optional(AvailableMixinsSchema),
        competition_warning: v.optional(v.boolean()),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
            ),
          ),
        ),
        guidance_warnings: v.optional(GuidanceWarningsSchema),
        pid: v.optional(PidSchema),
        types: v.pipe(
          v.array(v.partial(v.strictObject({ type: v.array(v.string()) }))),
          v.minLength(1),
        ),
        version: v.optional(
          v.array(
            v.strictObject({
              available_mixins: v.optional(AvailableMixinsSchema),
              competition_warning: v.optional(v.boolean()),
              duration: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                  ),
                ),
              ),
              guidance_warnings: v.optional(GuidanceWarningsSchema),
              pid: v.optional(PidSchema),
              types: v.pipe(
                v.array(v.partial(v.strictObject({ type: v.array(v.string()) }))),
                v.minLength(1),
              ),
            }),
          ),
        ),
      }),
    ),
  }),
)

export type AvailableVersionsElementSchema = v.InferOutput<typeof AvailableVersionsElementSchema>

export const AvailableSimulcastsSchema = v.strictObject({
  available: v.pipe(v.number(), v.integer()),
  available_versions_element: AvailableVersionsElementSchema,
})

export type AvailableSimulcastsSchema = v.InferOutput<typeof AvailableSimulcastsSchema>

export const AvailableVersionsSchema = v.strictObject({
  available: v.pipe(v.number(), v.integer()),
  available_versions_element: AvailableVersionsElementSchema,
})

export type AvailableVersionsSchema = v.InferOutput<typeof AvailableVersionsSchema>

export const AvailableWebcastsSchema = v.strictObject({
  available: v.pipe(v.number(), v.integer()),
  available_versions_element: AvailableVersionsElementSchema,
})

export type AvailableWebcastsSchema = v.InferOutput<typeof AvailableWebcastsSchema>

export const ContributionsMixinContributorNameSchema = v.strictObject({
  name: v.strictObject({
    family: v.optional(v.string()),
    given: v.optional(v.string()),
    name: v.partial(
      v.strictObject({
        family: v.string(),
        given: v.string(),
        presentation: v.string(),
        title: v.string(),
      }),
    ),
    presentation: v.optional(v.string()),
    title: v.optional(v.string()),
  }),
})

export type ContributionsMixinContributorNameSchema = v.InferOutput<
  typeof ContributionsMixinContributorNameSchema
>

export const TypeSchema = v.string()

export type TypeSchema = v.InferOutput<typeof TypeSchema>

export const ContributionsMixinContributorSchema = v.strictObject({
  contributor: v.strictObject({
    contributions_mixin_contributor_name: v.optional(ContributionsMixinContributorNameSchema),
    contributor: v.partial(
      v.strictObject({
        contributions_mixin_contributor_name: ContributionsMixinContributorNameSchema,
        href: v.string(),
        type: TypeSchema,
      }),
    ),
    href: v.optional(v.string()),
    type: v.optional(TypeSchema),
  }),
})

export type ContributionsMixinContributorSchema = v.InferOutput<
  typeof ContributionsMixinContributorSchema
>

export const ContributionsMixinContributionSchema = v.strictObject({
  contribution: v.strictObject({
    character_name: v.optional(v.string()),
    contribution: v.partial(
      v.strictObject({
        character_name: v.string(),
        contributions_mixin_contributor: ContributionsMixinContributorSchema,
        credit_role: v.partial(v.strictObject({ '#text': v.string(), id: v.string() })),
      }),
    ),
    contributions_mixin_contributor: v.optional(ContributionsMixinContributorSchema),
    credit_role: v.optional(v.partial(v.strictObject({ '#text': v.string(), id: v.string() }))),
  }),
})

export type ContributionsMixinContributionSchema = v.InferOutput<
  typeof ContributionsMixinContributionSchema
>

export const ContributionsMixinSchema = v.strictObject({
  contributions: v.strictObject({
    contributions: v.partial(
      v.strictObject({
        contributions_mixin_contribution: v.array(ContributionsMixinContributionSchema),
        href: v.string(),
      }),
    ),
    contributions_mixin_contribution: v.optional(v.array(ContributionsMixinContributionSchema)),
    href: v.optional(v.string()),
  }),
})

export type ContributionsMixinSchema = v.InferOutput<typeof ContributionsMixinSchema>

export const EmbargoedSchema = v.picklist(['true', 'false'])

export type EmbargoedSchema = v.InferOutput<typeof EmbargoedSchema>

export const ExpectedChildCountSchema = v.pipe(v.number(), v.integer())

export type ExpectedChildCountSchema = v.InferOutput<typeof ExpectedChildCountSchema>

export const GenreSchema = v.partial(
  v.strictObject({ '#text': v.string(), id: v.string(), type: v.string() }),
)

export type GenreSchema = v.InferOutput<typeof GenreSchema>

export const GenreGroupSchema = v.strictObject({
  genres: v.partial(v.strictObject({ genre: v.array(GenreSchema) })),
  id: v.optional(v.string()),
  type: v.optional(v.string()),
})

export type GenreGroupSchema = v.InferOutput<typeof GenreGroupSchema>

export const GenreGroupingsTypeSchema = v.partial(
  v.strictObject({ genre_group: v.array(GenreGroupSchema) }),
)

export type GenreGroupingsTypeSchema = v.InferOutput<typeof GenreGroupingsTypeSchema>

export const IdentifierSchema = v.partial(
  v.strictObject({ '#text': v.string(), authority: v.string(), type: v.string() }),
)

export type IdentifierSchema = v.InferOutput<typeof IdentifierSchema>

export const IdentifiersSchema = v.strictObject({
  identifier: v.pipe(v.array(IdentifierSchema), v.minLength(1)),
})

export type IdentifiersSchema = v.InferOutput<typeof IdentifiersSchema>

export const DeprecationAttributesSchema = v.strictObject({
  deprecated: v.boolean(),
  deprecated_since: v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
  replaced_by: v.string(),
})

export type DeprecationAttributesSchema = v.InferOutput<typeof DeprecationAttributesSchema>

export const ImageLinkSchema = v.strictObject({
  image: v.union([
    DeprecationAttributesSchema,
    v.object({
      image: v.strictObject({ pid: v.optional(PidSchema), template_url: v.string() }),
      pid: v.optional(PidSchema),
      template_url: v.string(),
    }),
  ]),
})

export type ImageLinkSchema = v.InferOutput<typeof ImageLinkSchema>

export const ImagesMixinSchema = v.strictObject({
  images: v.partial(
    v.strictObject({
      image: v.strictObject({
        href: v.optional(v.string()),
        images: v.partial(
          v.strictObject({
            image: v.strictObject({
              href: v.optional(v.string()),
              inherited_from: v.optional(
                v.partial(v.strictObject({ href: v.string(), result_type: v.string() })),
              ),
              template_url: v.string(),
              type: v.optional(v.string()),
            }),
          }),
        ),
        inherited_from: v.optional(
          v.partial(v.strictObject({ href: v.string(), result_type: v.string() })),
        ),
        template_url: v.string(),
        type: v.optional(v.string()),
      }),
    }),
  ),
})

export type ImagesMixinSchema = v.InferOutput<typeof ImagesMixinSchema>

export const IsEmbeddableSchema = v.boolean()

export type IsEmbeddableSchema = v.InferOutput<typeof IsEmbeddableSchema>

export const MidSchema = v.string()

export type MidSchema = v.InferOutput<typeof MidSchema>

export const MasterBrandLinkSchema = v.strictObject({
  master_brand: v.strictObject({
    href: v.string(),
    master_brand: v.strictObject({ href: v.string(), mid: MidSchema, result_type: v.string() }),
    mid: MidSchema,
    result_type: v.string(),
  }),
})

export type MasterBrandLinkSchema = v.InferOutput<typeof MasterBrandLinkSchema>

export const PreviousNextMixinSchema = v.strictObject({
  previous_next: v.strictObject({
    next: v.optional(ReferenceSchema),
    previous: v.optional(ReferenceSchema),
    previous_next: v.partial(v.strictObject({ next: ReferenceSchema, previous: ReferenceSchema })),
  }),
})

export type PreviousNextMixinSchema = v.InferOutput<typeof PreviousNextMixinSchema>

export const FormatSchema = v.partial(
  v.strictObject({ '#text': v.string(), format_id: v.string() }),
)

export type FormatSchema = v.InferOutput<typeof FormatSchema>

export const ProgrammeFormatsSchema = v.strictObject({
  format: v.pipe(v.array(FormatSchema), v.minLength(1)),
})

export type ProgrammeFormatsSchema = v.InferOutput<typeof ProgrammeFormatsSchema>

export const ProgrammeTypeSchema = v.strictObject({ value: v.string() })

export type ProgrammeTypeSchema = v.InferOutput<typeof ProgrammeTypeSchema>

export const IsExternalSchema = v.boolean()

export type IsExternalSchema = v.InferOutput<typeof IsExternalSchema>

export const PositionSchema = v.pipe(v.number(), v.integer())

export type PositionSchema = v.InferOutput<typeof PositionSchema>

export const LongSchema = v.string()

export type LongSchema = v.InferOutput<typeof LongSchema>

export const MediumSchema = v.string()

export type MediumSchema = v.InferOutput<typeof MediumSchema>

export const ShortSchema = v.string()

export type ShortSchema = v.InferOutput<typeof ShortSchema>

export const SynopsesSchema = v.partial(
  v.strictObject({ long: LongSchema, medium: MediumSchema, short: ShortSchema }),
)

export type SynopsesSchema = v.InferOutput<typeof SynopsesSchema>

export const UriSchema = v.string()

export type UriSchema = v.InferOutput<typeof UriSchema>

export const RelatedLinkSchema = v.strictObject({
  availability: v.optional(
    v.partial(
      v.strictObject({
        end: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  ),
  is_external: v.optional(IsExternalSchema),
  pid: PidSchema,
  position: v.optional(PositionSchema),
  synopses: v.optional(SynopsesSchema),
  title: v.optional(TitleSchema),
  type: v.optional(TypeSchema),
  uri: v.optional(UriSchema),
})

export type RelatedLinkSchema = v.InferOutput<typeof RelatedLinkSchema>

export const RelatedLinksSchema = v.partial(
  v.strictObject({ related_link: v.array(RelatedLinkSchema) }),
)

export type RelatedLinksSchema = v.InferOutput<typeof RelatedLinksSchema>

export const ReleaseDateGroupSchema = v.partial(
  v.strictObject({
    release_date: v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    release_year: v.pipe(v.string(), v.regex(/[0-9]{4}/)),
    release_year_month: v.pipe(v.string(), v.regex(/[0-9]{4}-[0-9]{2}/)),
  }),
)

export type ReleaseDateGroupSchema = v.InferOutput<typeof ReleaseDateGroupSchema>

export const UpdatedTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type UpdatedTimeSchema = v.InferOutput<typeof UpdatedTimeSchema>

export const BrandSchema = v.strictObject({
  alternate_images_mixin: v.optional(AlternateImagesMixinSchema),
  availability_mixin: v.optional(AvailabilityMixinSchema),
  contributions_mixin: v.optional(ContributionsMixinSchema),
  embargoed: EmbargoedSchema,
  expected_child_count: v.optional(ExpectedChildCountSchema),
  franchises: v.optional(ReferenceSchema),
  genre_groupings: v.optional(GenreGroupingsTypeSchema),
  identifiers: v.optional(IdentifiersSchema),
  image_link: v.optional(ImageLinkSchema),
  images_mixin: v.optional(ImagesMixinSchema),
  is_embeddable: v.optional(IsEmbeddableSchema),
  items_for: v.optional(ReferenceSchema),
  master_brand_link: v.optional(MasterBrandLinkSchema),
  partner: PidSchema,
  pid: PidSchema,
  previous_next_mixin: v.optional(PreviousNextMixinSchema),
  programme_formats: v.optional(ProgrammeFormatsSchema),
  programme_type: v.optional(ProgrammeTypeSchema),
  related_links: v.optional(RelatedLinksSchema),
  release_date_group: v.optional(ReleaseDateGroupSchema),
  synopses: v.optional(SynopsesSchema),
  title: v.optional(TitleSchema),
  updated_time: UpdatedTimeSchema,
  uri: v.optional(UriSchema),
})

export type BrandSchema = v.InferOutput<typeof BrandSchema>

export const IdSchema = v.partial(
  v.strictObject({ '#text': v.string(), authority: v.string(), type: v.string() }),
)

export type IdSchema = v.InferOutput<typeof IdSchema>

export const IdsSchema = v.strictObject({ id: v.pipe(v.array(IdSchema), v.minLength(1)) })

export type IdsSchema = v.InferOutput<typeof IdsSchema>

export const IsAudioDescribedSchema = v.boolean()

export type IsAudioDescribedSchema = v.InferOutput<typeof IsAudioDescribedSchema>

export const IsBlankedSchema = v.boolean()

export type IsBlankedSchema = v.InferOutput<typeof IsBlankedSchema>

export const IsCriticalSchema = v.boolean()

export type IsCriticalSchema = v.InferOutput<typeof IsCriticalSchema>

export const IsRepeatSchema = v.boolean()

export type IsRepeatSchema = v.InferOutput<typeof IsRepeatSchema>

export const IsSimulcastSchema = v.boolean()

export type IsSimulcastSchema = v.InferOutput<typeof IsSimulcastSchema>

export const TxTimeSchema = v.partial(
  v.strictObject({
    credits_showing: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TxTimeSchema = v.InferOutput<typeof TxTimeSchema>

export const BroadcastSchema = v.strictObject({
  ancestor_titles: v.optional(AncestorTitlesSchema),
  ancestors_titles: v.optional(AncestorsTitlesSchema),
  broadcast_of: v.optional(v.array(PidReferenceSchema)),
  identifiers: v.optional(IdentifiersSchema),
  ids: v.optional(IdsSchema),
  image_link: v.optional(ImageLinkSchema),
  images_mixin: v.optional(ImagesMixinSchema),
  is_audio_described: v.optional(IsAudioDescribedSchema),
  is_blanked: v.optional(IsBlankedSchema),
  is_critical: v.optional(IsCriticalSchema),
  is_repeat: v.optional(IsRepeatSchema),
  is_simulcast: v.optional(IsSimulcastSchema),
  partner: PidSchema,
  pid: PidSchema,
  published_time: v.optional(BroadcastTimeSchema),
  service: v.optional(ServiceReferenceSchema),
  tx_time: v.optional(TxTimeSchema),
  updated_time: v.optional(UpdatedTimeSchema),
})

export type BroadcastSchema = v.InferOutput<typeof BroadcastSchema>

export const BroadcastOfSchema = PidReferenceSchema

export type BroadcastOfSchema = v.InferOutput<typeof BroadcastOfSchema>

export const SidSchema = v.pipe(v.string(), v.regex(/[a-z0-9A-Z_\.\-]+/))

export type SidSchema = v.InferOutput<typeof SidSchema>

export const BroadcasterSchema = v.strictObject({
  href: v.string(),
  result_type: v.string(),
  sid: SidSchema,
})

export type BroadcasterSchema = v.InferOutput<typeof BroadcasterSchema>

export const CaptionSchema = v.string()

export type CaptionSchema = v.InferOutput<typeof CaptionSchema>

export const CatalogueNumberSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type CatalogueNumberSchema = v.InferOutput<typeof CatalogueNumberSchema>

export const MusicCodeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8))

export type MusicCodeSchema = v.InferOutput<typeof MusicCodeSchema>

export const OffsetInSchema = v.strictObject({
  href: v.string(),
  offset: v.optional(v.pipe(v.number(), v.integer())),
  position: v.optional(v.number()),
  programme: PidSchema,
  version: PidSchema,
})

export type OffsetInSchema = v.InferOutput<typeof OffsetInSchema>

export const OffsetsSchema = v.partial(v.strictObject({ offset_in: v.array(OffsetInSchema) }))

export type OffsetsSchema = v.InferOutput<typeof OffsetsSchema>

export const PlayedInLinksSchema = v.partial(
  v.strictObject({
    played_in: v.partial(
      v.strictObject({
        href: v.string(),
        played_in: v.partial(v.strictObject({ href: v.string(), result_type: v.string() })),
        result_type: v.string(),
      }),
    ),
  }),
)

export type PlayedInLinksSchema = v.InferOutput<typeof PlayedInLinksSchema>

export const PlayEventSchema = v.strictObject({
  offset: v.optional(v.pipe(v.number(), v.integer())),
  pid: PidSchema,
  played_in_links: v.optional(v.array(PlayedInLinksSchema)),
  position: v.optional(v.number()),
  synopses: v.optional(SynopsesSchema),
  title: v.optional(v.string()),
})

export type PlayEventSchema = v.InferOutput<typeof PlayEventSchema>

export const PlayEventsSchema = v.partial(v.strictObject({ play_event: v.array(PlayEventSchema) }))

export type PlayEventsSchema = v.InferOutput<typeof PlayEventsSchema>

export const PublisherSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type PublisherSchema = v.InferOutput<typeof PublisherSchema>

export const RecordLabelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type RecordLabelSchema = v.InferOutput<typeof RecordLabelSchema>

export const RecordingDateSchema = v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(10))

export type RecordingDateSchema = v.InferOutput<typeof RecordingDateSchema>

export const ReleaseTitleSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type ReleaseTitleSchema = v.InferOutput<typeof ReleaseTitleSchema>

export const SnippetUrlSchema = v.string()

export type SnippetUrlSchema = v.InferOutput<typeof SnippetUrlSchema>

export const SourceMediaSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type SourceMediaSchema = v.InferOutput<typeof SourceMediaSchema>

export const TrackNumberSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8))

export type TrackNumberSchema = v.InferOutput<typeof TrackNumberSchema>

export const TrackSideSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8))

export type TrackSideSchema = v.InferOutput<typeof TrackSideSchema>

export const ItemSchema = v.strictObject({
  catalogue_number: v.optional(CatalogueNumberSchema),
  contributions_mixin: v.optional(ContributionsMixinSchema),
  duration: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  identifiers: v.optional(IdentifiersSchema),
  ids: v.optional(IdsSchema),
  images_mixin: v.optional(ImagesMixinSchema),
  item_of: v.optional(ReferenceSchema),
  music_code: v.optional(MusicCodeSchema),
  offsets: v.optional(OffsetsSchema),
  partner: PidSchema,
  pid: PidSchema,
  play_events: v.optional(PlayEventsSchema),
  publisher: v.optional(PublisherSchema),
  record_label: v.optional(RecordLabelSchema),
  recording_date: v.optional(RecordingDateSchema),
  release_title: v.optional(ReleaseTitleSchema),
  snippet_url: v.optional(SnippetUrlSchema),
  source_media: v.optional(SourceMediaSchema),
  synopses: v.optional(SynopsesSchema),
  title: v.optional(TitleSchema),
  track_number: v.optional(TrackNumberSchema),
  track_side: v.optional(TrackSideSchema),
  type: v.optional(v.string()),
  updated_time: v.optional(UpdatedTimeSchema),
})

export type ItemSchema = v.InferOutput<typeof ItemSchema>

export const ChapterSchema = ItemSchema

export type ChapterSchema = v.InferOutput<typeof ChapterSchema>

export const DeprecatedReferenceElementSchema = v.intersect([
  ReferenceAttributesSchema,
  DeprecationAttributesSchema,
])

export type DeprecatedReferenceElementSchema = v.InferOutput<
  typeof DeprecatedReferenceElementSchema
>

export const GenreGroupsTypeSchema = v.intersect([
  DeprecatedReferenceElementSchema,
  v.partial(v.looseObject({ genre_group: v.array(GenreGroupSchema) })),
])

export type GenreGroupsTypeSchema = v.InferOutput<typeof GenreGroupsTypeSchema>

export const MediaTypeSchema = v.picklist(['Video', 'Audio'])

export type MediaTypeSchema = v.InferOutput<typeof MediaTypeSchema>

export const OriginalVersionDurationSchema = v.partial(
  v.strictObject({
    version: v.strictObject({
      duration: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
          ),
        ),
      ),
      href: v.string(),
      pid: PidSchema,
      version: v.optional(
        v.strictObject({
          duration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
              ),
            ),
          ),
          href: v.string(),
          pid: PidSchema,
        }),
      ),
    }),
  }),
)

export type OriginalVersionDurationSchema = v.InferOutput<typeof OriginalVersionDurationSchema>

export const VersionAvailabilitySchema = v.strictObject({
  availability: v.strictObject({
    availability: v.strictObject({
      availability_end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      availability_start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      available_media_sets: AvailableMediaSetsSchema,
      status: v.optional(v.string()),
    }),
    availability_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    availability_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    available_media_sets: AvailableMediaSetsSchema,
    status: v.optional(v.string()),
  }),
})

export type VersionAvailabilitySchema = v.InferOutput<typeof VersionAvailabilitySchema>

export const VersionAvailabilityMixinSchema = v.partial(
  v.strictObject({
    version: v.array(
      v.strictObject({
        availabilities: v.optional(
          v.array(
            v.strictObject({
              version_availability: v.pipe(v.array(VersionAvailabilitySchema), v.minLength(1)),
            }),
          ),
        ),
        competition_warning: v.optional(v.string()),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
            ),
          ),
        ),
        guidance_warnings: v.optional(GuidanceWarningsSchema),
        pid: v.optional(PidSchema),
        types: v.pipe(
          v.array(v.partial(v.strictObject({ type: v.array(v.string()) }))),
          v.minLength(1),
        ),
        version: v.optional(
          v.array(
            v.strictObject({
              availabilities: v.optional(
                v.array(
                  v.strictObject({
                    version_availability: v.pipe(
                      v.array(VersionAvailabilitySchema),
                      v.minLength(1),
                    ),
                  }),
                ),
              ),
              competition_warning: v.optional(v.string()),
              duration: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                  ),
                ),
              ),
              guidance_warnings: v.optional(GuidanceWarningsSchema),
              pid: v.optional(PidSchema),
              types: v.pipe(
                v.array(v.partial(v.strictObject({ type: v.array(v.string()) }))),
                v.minLength(1),
              ),
            }),
          ),
        ),
      }),
    ),
  }),
)

export type VersionAvailabilityMixinSchema = v.InferOutput<typeof VersionAvailabilityMixinSchema>

export const VersionsSchema = v.strictObject({
  available: v.pipe(v.number(), v.integer()),
  version_availability_mixin: VersionAvailabilityMixinSchema,
})

export type VersionsSchema = v.InferOutput<typeof VersionsSchema>

export const VersionsMixinSchema = v.partial(
  v.strictObject({
    available_simulcasts: AvailableSimulcastsSchema,
    available_versions: AvailableVersionsSchema,
    available_webcasts: AvailableWebcastsSchema,
    versions: v.array(VersionsSchema),
  }),
)

export type VersionsMixinSchema = v.InferOutput<typeof VersionsMixinSchema>

export const ClipSchema = v.strictObject({
  advertising_allowed: AdvertisingAllowedSchema,
  alternate_images_mixin: v.optional(AlternateImagesMixinSchema),
  ancestor_titles: v.optional(AncestorTitlesSchema),
  ancestors: v.optional(ReferenceSchema),
  ancestors_titles: v.optional(AncestorsTitlesSchema),
  availability_mixin: v.optional(AvailabilityMixinSchema),
  caption: v.optional(CaptionSchema),
  clip_of: v.optional(PidReferenceSchema),
  contributions_mixin: v.optional(ContributionsMixinSchema),
  embargoed: EmbargoedSchema,
  genre_groupings: v.optional(GenreGroupingsTypeSchema),
  genre_groups: v.optional(GenreGroupsTypeSchema),
  identifiers: v.optional(IdentifiersSchema),
  image_link: v.optional(ImageLinkSchema),
  images_mixin: v.optional(ImagesMixinSchema),
  is_embeddable: v.optional(IsEmbeddableSchema),
  items_for: v.optional(ReferenceSchema),
  master_brand_link: v.optional(MasterBrandLinkSchema),
  media_type: v.optional(MediaTypeSchema),
  original_version_duration: v.optional(OriginalVersionDurationSchema),
  partner: PidSchema,
  pid: PidSchema,
  previous_next_mixin: v.optional(PreviousNextMixinSchema),
  programme_formats: v.optional(ProgrammeFormatsSchema),
  related_links: v.optional(RelatedLinksSchema),
  release_date_group: v.optional(ReleaseDateGroupSchema),
  synopses: v.optional(SynopsesSchema),
  title: v.optional(TitleSchema),
  updated_time: UpdatedTimeSchema,
  uri: v.optional(UriSchema),
  versions_mixin: v.optional(VersionsMixinSchema),
})

export type ClipSchema = v.InferOutput<typeof ClipSchema>

export const ClipOfSchema = PidReferenceSchema

export type ClipOfSchema = v.InferOutput<typeof ClipOfSchema>

export const CodeSchema = v.string()

export type CodeSchema = v.InferOutput<typeof CodeSchema>

export const ForProgrammeSchema = v.partial(v.strictObject({ href: v.string() }))

export type ForProgrammeSchema = v.InferOutput<typeof ForProgrammeSchema>

export const ForProgrammesSchema = v.partial(
  v.strictObject({ for_programme: v.array(ForProgrammeSchema) }),
)

export type ForProgrammesSchema = v.InferOutput<typeof ForProgrammesSchema>

export const ScheduledSchema = v.partial(
  v.strictObject({
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ScheduledSchema = v.InferOutput<typeof ScheduledSchema>

export const UrlKeySchema = v.string()

export type UrlKeySchema = v.InferOutput<typeof UrlKeySchema>

export const GroupBodySchema = v.strictObject({
  alternate_images_mixin: v.optional(AlternateImagesMixinSchema),
  embargoed: EmbargoedSchema,
  for_programmes: v.optional(ForProgrammesSchema),
  identifiers: v.optional(IdentifiersSchema),
  ids: v.optional(IdsSchema),
  images_mixin: v.optional(ImagesMixinSchema),
  master_brand_link: v.optional(MasterBrandLinkSchema),
  partner: PidSchema,
  pid: PidSchema,
  related_links: v.optional(RelatedLinksSchema),
  scheduled: v.optional(ScheduledSchema),
  synopses: v.optional(SynopsesSchema),
  title: v.optional(TitleSchema),
  updated_time: UpdatedTimeSchema,
  url_key: v.optional(UrlKeySchema),
})

export type GroupBodySchema = v.InferOutput<typeof GroupBodySchema>

export const CollectionSchema = GroupBodySchema

export type CollectionSchema = v.InferOutput<typeof CollectionSchema>

export const CompetitionWarningSchema = v.boolean()

export type CompetitionWarningSchema = v.InferOutput<typeof CompetitionWarningSchema>

export const ContextSchema = v.strictObject({
  cascades_to_descendants: v.optional(v.boolean()),
  href: v.optional(v.string()),
  pid: PidSchema,
  result_type: v.string(),
})

export type ContextSchema = v.InferOutput<typeof ContextSchema>

export const ContributorNameSchema = v.strictObject({
  name: v.strictObject({
    family: v.optional(v.string()),
    given: v.optional(v.string()),
    lang: v.optional(v.string()),
    name: v.partial(
      v.strictObject({
        family: v.string(),
        given: v.string(),
        lang: v.string(),
        presentation: v.string(),
        title: v.string(),
      }),
    ),
    presentation: v.optional(v.string()),
    title: v.optional(v.string()),
  }),
})

export type ContributorNameSchema = v.InferOutput<typeof ContributorNameSchema>

export const ContributorToSchema = v.strictObject({ href: v.string(), result_type: v.string() })

export type ContributorToSchema = v.InferOutput<typeof ContributorToSchema>

export const DisambiguationSchema = v.string()

export type DisambiguationSchema = v.InferOutput<typeof DisambiguationSchema>

export const ContributorSchema = v.strictObject({
  contributor_name: v.optional(ContributorNameSchema),
  contributor_to: v.optional(v.array(ContributorToSchema)),
  disambiguation: v.optional(DisambiguationSchema),
  href: v.optional(v.string()),
  identifiers: v.optional(IdentifiersSchema),
  ids: v.optional(IdsSchema),
  partner: PidSchema,
  pid: PidSchema,
  type: v.optional(TypeSchema),
})

export type ContributorSchema = v.InferOutput<typeof ContributorSchema>

export const CreditsTimeSchema = v.partial(
  v.strictObject({
    squeeze_end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    squeeze_start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type CreditsTimeSchema = v.InferOutput<typeof CreditsTimeSchema>

export const DatumSchema = v.string()

export type DatumSchema = v.InferOutput<typeof DatumSchema>

export const DataSchema = v.partial(v.strictObject({ datum: DatumSchema }))

export type DataSchema = v.InferOutput<typeof DataSchema>

export const DateRange2Schema = DateRangeSchema

export type DateRange2Schema = v.InferOutput<typeof DateRange2Schema>

export const DependencyOnSchema = v.partial(
  v.strictObject({ filter: v.string(), value: v.string() }),
)

export type DependencyOnSchema = v.InferOutput<typeof DependencyOnSchema>

export const DeprecatedSchema = v.strictObject({
  deprecated_since: v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
  name: v.string(),
  replaced_by: v.optional(v.string()),
  replacement_type: v.optional(v.string()),
  type: v.string(),
})

export type DeprecatedSchema = v.InferOutput<typeof DeprecatedSchema>

export const DeprecationsSchema = v.partial(
  v.strictObject({ deprecated: v.array(DeprecatedSchema) }),
)

export type DeprecationsSchema = v.InferOutput<typeof DeprecationsSchema>

export const DescriptionSchema = v.string()

export type DescriptionSchema = v.InferOutput<typeof DescriptionSchema>

export const DimensionsSchema = v.partial(
  v.strictObject({
    height: v.pipe(v.number(), v.integer()),
    width: v.pipe(v.number(), v.integer()),
  }),
)

export type DimensionsSchema = v.InferOutput<typeof DimensionsSchema>

export const EndSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EndSchema = v.InferOutput<typeof EndSchema>

export const EndTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EndTimeSchema = v.InferOutput<typeof EndTimeSchema>

export const HasGuidanceSchema = v.boolean()

export type HasGuidanceSchema = v.InferOutput<typeof HasGuidanceSchema>

export const IsStackedSchema = v.boolean()

export type IsStackedSchema = v.InferOutput<typeof IsStackedSchema>

export const EpisodeSchema = v.strictObject({
  advertising_allowed: AdvertisingAllowedSchema,
  alternate_images_mixin: v.optional(AlternateImagesMixinSchema),
  ancestor_titles: v.optional(AncestorTitlesSchema),
  ancestors: v.optional(ReferenceSchema),
  ancestors_titles: v.optional(AncestorsTitlesSchema),
  availability_mixin: v.optional(AvailabilityMixinSchema),
  contributions_mixin: v.optional(ContributionsMixinSchema),
  embargoed: EmbargoedSchema,
  episode_of: v.optional(PidReferenceSchema),
  genre_groupings: v.optional(GenreGroupingsTypeSchema),
  genre_groups: v.optional(GenreGroupsTypeSchema),
  has_guidance: v.optional(HasGuidanceSchema),
  identifiers: v.optional(IdentifiersSchema),
  image_link: v.optional(ImageLinkSchema),
  images_mixin: v.optional(ImagesMixinSchema),
  is_embeddable: v.optional(IsEmbeddableSchema),
  is_stacked: v.optional(IsStackedSchema),
  items_for: v.optional(ReferenceSchema),
  master_brand_link: v.optional(MasterBrandLinkSchema),
  media_type: v.optional(MediaTypeSchema),
  original_version_duration: v.optional(OriginalVersionDurationSchema),
  partner: PidSchema,
  pid: PidSchema,
  presentation_title: v.optional(PresentationTitleSchema),
  previous_next_mixin: v.optional(PreviousNextMixinSchema),
  programme_formats: v.optional(ProgrammeFormatsSchema),
  programme_type: v.optional(ProgrammeTypeSchema),
  related_links: v.optional(RelatedLinksSchema),
  release_date_group: v.optional(ReleaseDateGroupSchema),
  synopses: v.optional(SynopsesSchema),
  title: v.optional(TitleSchema),
  updated_time: UpdatedTimeSchema,
  uri: v.optional(UriSchema),
  versions_mixin: v.optional(VersionsMixinSchema),
})

export type EpisodeSchema = v.InferOutput<typeof EpisodeSchema>

export const EpisodeOfSchema = PidReferenceSchema

export type EpisodeOfSchema = v.InferOutput<typeof EpisodeOfSchema>

export const ErrorNameSchema = v.string()

export type ErrorNameSchema = v.InferOutput<typeof ErrorNameSchema>

export const ExprSchema = v.string()

export type ExprSchema = v.InferOutput<typeof ExprSchema>

export const FormatStringSchema = v.string()

export type FormatStringSchema = v.InferOutput<typeof FormatStringSchema>

export const MessageSchema = v.string()

export type MessageSchema = v.InferOutput<typeof MessageSchema>

export const RetryableSchema = v.boolean()

export type RetryableSchema = v.InferOutput<typeof RetryableSchema>

export const XqueryVersionSchema = v.pipe(
  v.picklist(['1.0-ml', '0.9-ml', '1.0', 'XSLT']),
  v.description('The XQuery language version.'),
)

export type XqueryVersionSchema = v.InferOutput<typeof XqueryVersionSchema>

export const ErrorSchema = v.strictObject({
  code: CodeSchema,
  data: DataSchema,
  'error-name': ErrorNameSchema,
  expr: ExprSchema,
  'format-string': FormatStringSchema,
  message: MessageSchema,
  retryable: RetryableSchema,
  'xquery-version': XqueryVersionSchema,
})

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const ErrorsSchema = v.partial(v.strictObject({ error: ErrorSchema }))

export type ErrorsSchema = v.InferOutput<typeof ErrorsSchema>

export const ReleaseStatusTypeSchema = v.picklist(['alpha', 'beta', 'supported', 'deprecated'])

export type ReleaseStatusTypeSchema = v.InferOutput<typeof ReleaseStatusTypeSchema>

export const OptionSchema = v.strictObject({
  href: v.optional(v.string()),
  release_status: v.optional(ReleaseStatusTypeSchema),
  title: v.string(),
  value: v.string(),
})

export type OptionSchema = v.InferOutput<typeof OptionSchema>

export const ProhibitsSchema = v.partial(
  v.strictObject({
    filter: v.array(v.strictObject({ name: v.string() })),
    mixin: v.array(
      v.strictObject({
        filter: v.optional(v.array(v.strictObject({ name: v.string() }))),
        mixin: v.optional(v.array(v.strictObject({ name: v.string() }))),
        name: v.string(),
      }),
    ),
  }),
)

export type ProhibitsSchema = v.InferOutput<typeof ProhibitsSchema>

export const FilterSchema = v.strictObject({
  default: v.optional(v.string()),
  depends_on: v.optional(v.string()),
  deprecated: v.optional(v.boolean()),
  deprecated_since: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
  guaranteed_until: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
  max_value: v.optional(v.pipe(v.number(), v.integer())),
  min_value: v.optional(v.pipe(v.number(), v.integer())),
  multiple_values: v.optional(v.boolean()),
  name: v.string(),
  option: v.optional(v.array(OptionSchema)),
  prefer: v.optional(v.string()),
  prohibits: v.optional(v.array(ProhibitsSchema)),
  release_status: v.optional(ReleaseStatusTypeSchema),
  replaced_by: v.optional(v.string()),
  required: v.optional(v.boolean()),
  title: v.string(),
  type: v.string(),
})

export type FilterSchema = v.InferOutput<typeof FilterSchema>

export const UnstableFiltersSchema = v.partial(v.strictObject({ filter: v.array(FilterSchema) }))

export type UnstableFiltersSchema = v.InferOutput<typeof UnstableFiltersSchema>

export const FiltersSchema = v.partial(
  v.strictObject({ filter: v.array(FilterSchema), unstable_filters: UnstableFiltersSchema }),
)

export type FiltersSchema = v.InferOutput<typeof FiltersSchema>

export const MixinSchema = v.strictObject({
  affected_by: v.optional(v.array(AffectedBySchema)),
  dependency_on: v.optional(v.array(DependencyOnSchema)),
  depends_on: v.optional(v.string()),
  deprecated: v.optional(v.boolean()),
  deprecated_since: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
  guaranteed_until: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
  href: v.optional(v.string()),
  name: v.string(),
  prohibits: v.optional(v.array(ProhibitsSchema)),
  release_status: v.optional(ReleaseStatusTypeSchema),
  replaced_by: v.optional(v.string()),
  title: v.string(),
})

export type MixinSchema = v.InferOutput<typeof MixinSchema>

export const UnstableMixinsSchema = v.partial(v.strictObject({ mixin: v.array(MixinSchema) }))

export type UnstableMixinsSchema = v.InferOutput<typeof UnstableMixinsSchema>

export const MixinsSchema = v.partial(
  v.strictObject({ mixin: v.array(MixinSchema), unstable_mixins: UnstableMixinsSchema }),
)

export type MixinsSchema = v.InferOutput<typeof MixinsSchema>

export const SortDirectionSchema = v.strictObject({
  href: v.string(),
  is_default: v.string(),
  name: v.string(),
  value: v.string(),
})

export type SortDirectionSchema = v.InferOutput<typeof SortDirectionSchema>

export const SortSchema = v.strictObject({
  deprecated: v.optional(v.boolean()),
  deprecated_since: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
  guaranteed_until: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
  is_default: v.optional(v.string()),
  name: v.string(),
  release_status: v.optional(ReleaseStatusTypeSchema),
  replaced_by: v.optional(v.string()),
  sort_direction: v.optional(v.array(SortDirectionSchema)),
  title: v.string(),
})

export type SortSchema = v.InferOutput<typeof SortSchema>

export const UnstableSortsSchema = v.partial(v.strictObject({ sort: v.array(SortSchema) }))

export type UnstableSortsSchema = v.InferOutput<typeof UnstableSortsSchema>

export const SortsSchema = v.partial(
  v.strictObject({ sort: v.array(SortSchema), unstable_sorts: UnstableSortsSchema }),
)

export type SortsSchema = v.InferOutput<typeof SortsSchema>

export const FeedSchema = v.strictObject({
  deprecations: v.optional(DeprecationsSchema),
  filters: v.optional(FiltersSchema),
  href: v.string(),
  mixins: v.optional(MixinsSchema),
  name: v.string(),
  rel: v.string(),
  release_status: v.optional(ReleaseStatusTypeSchema),
  sorts: v.optional(SortsSchema),
  title: v.string(),
})

export type FeedSchema = v.InferOutput<typeof FeedSchema>

export const FeedsSchema = v.partial(
  v.strictObject({
    deployment_root: v.string(),
    deprecations: DeprecationsSchema,
    feed: v.array(FeedSchema),
  }),
)

export type FeedsSchema = v.InferOutput<typeof FeedsSchema>

export const FocusPointSchema = v.partial(
  v.strictObject({ x: v.pipe(v.number(), v.integer()), y: v.pipe(v.number(), v.integer()) }),
)

export type FocusPointSchema = v.InferOutput<typeof FocusPointSchema>

export const FranchiseSchema = GroupBodySchema

export type FranchiseSchema = v.InferOutput<typeof FranchiseSchema>

export const FranchisesSchema = ReferenceSchema

export type FranchisesSchema = v.InferOutput<typeof FranchisesSchema>

export const GallerySchema = GroupBodySchema

export type GallerySchema = v.InferOutput<typeof GallerySchema>

export const GenreGroupingsSchema = GenreGroupingsTypeSchema

export type GenreGroupingsSchema = v.InferOutput<typeof GenreGroupingsSchema>

export const GenreGroupsSchema = GenreGroupsTypeSchema

export type GenreGroupsSchema = v.InferOutput<typeof GenreGroupsSchema>

export const HighlightSchema = ItemSchema

export type HighlightSchema = v.InferOutput<typeof HighlightSchema>

export const SizeSchema = v.partial(v.strictObject({ units: v.string() }))

export type SizeSchema = v.InferOutput<typeof SizeSchema>

export const SourceAssetSchema = v.partial(
  v.strictObject({
    dimensions: DimensionsSchema,
    focus_point: FocusPointSchema,
    mime_type: v.string(),
    size: SizeSchema,
    uri: v.string(),
  }),
)

export type SourceAssetSchema = v.InferOutput<typeof SourceAssetSchema>

export const ImageSchema = v.strictObject({
  author: v.optional(v.string()),
  embargoed: EmbargoedSchema,
  identifiers: v.optional(IdentifiersSchema),
  partner: PidSchema,
  pid: PidSchema,
  shoot_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  source_asset: v.optional(SourceAssetSchema),
  synopses: v.optional(SynopsesSchema),
  template_url: v.optional(v.string()),
  title: v.optional(TitleSchema),
  type: v.optional(v.string()),
})

export type ImageSchema = v.InferOutput<typeof ImageSchema>

export const IsConcreteSchema = v.boolean()

export type IsConcreteSchema = v.InferOutput<typeof IsConcreteSchema>

export const IsDownloadableSchema = v.boolean()

export type IsDownloadableSchema = v.InferOutput<typeof IsDownloadableSchema>

export const IsSignedSchema = v.boolean()

export type IsSignedSchema = v.InferOutput<typeof IsSignedSchema>

export const IsStreamableSchema = v.boolean()

export type IsStreamableSchema = v.InferOutput<typeof IsStreamableSchema>

export const ItemOfSchema = ReferenceSchema

export type ItemOfSchema = v.InferOutput<typeof ItemOfSchema>

export const ItemsForSchema = ReferenceSchema

export type ItemsForSchema = v.InferOutput<typeof ItemsForSchema>

export const NameSchema = v.string()

export type NameSchema = v.InferOutput<typeof NameSchema>

export const MasterBrandSchema = v.strictObject({
  colour: v.optional(v.string()),
  competition_warning: v.optional(v.strictObject({ href: v.string(), pid: PidSchema })),
  ident: v.optional(v.string()),
  identifiers: v.optional(IdentifiersSchema),
  image_link: v.optional(ImageLinkSchema),
  images_mixin: v.optional(ImagesMixinSchema),
  master_brand_date_range: v.optional(
    v.partial(
      v.strictObject({
        end: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  ),
  mid: MidSchema,
  name: v.optional(NameSchema),
  partner: PidSchema,
  position: v.optional(PositionSchema),
  synopses: v.optional(
    v.partial(v.strictObject({ long: LongSchema, medium: MediumSchema, short: ShortSchema })),
  ),
  title: v.optional(TitleSchema),
  url_key: v.optional(v.string()),
})

export type MasterBrandSchema = v.InferOutput<typeof MasterBrandSchema>

export const MediaAvailabilityTimeSchema = DateRangeSchema

export type MediaAvailabilityTimeSchema = v.InferOutput<typeof MediaAvailabilityTimeSchema>

export const MusicSchema = ItemSchema

export type MusicSchema = v.InferOutput<typeof MusicSchema>

export const NextSchema = v.strictObject({ href: v.string() })

export type NextSchema = v.InferOutput<typeof NextSchema>

export const PreviousSchema = v.strictObject({ href: v.string() })

export type PreviousSchema = v.InferOutput<typeof PreviousSchema>

export const PaginationSchema = v.partial(
  v.strictObject({ next: NextSchema, previous: PreviousSchema }),
)

export type PaginationSchema = v.InferOutput<typeof PaginationSchema>

export const PrioritySchema = v.pipe(v.number(), v.integer())

export type PrioritySchema = v.InferOutput<typeof PrioritySchema>

export const PromotedBySchema = v.string()

export type PromotedBySchema = v.InferOutput<typeof PromotedBySchema>

export const PromotedForSchema = v.string()

export type PromotedForSchema = v.InferOutput<typeof PromotedForSchema>

export const StartTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StartTimeSchema = v.InferOutput<typeof StartTimeSchema>

export const UrlSchema = v.string()

export type UrlSchema = v.InferOutput<typeof UrlSchema>

export const PromotionSchema = v.strictObject({
  context: v.optional(ContextSchema),
  end_time: v.optional(EndTimeSchema),
  identifiers: v.optional(IdentifiersSchema),
  partner: PidSchema,
  pid: PidSchema,
  priority: v.optional(PrioritySchema),
  promoted_by: v.optional(PromotedBySchema),
  promoted_for: v.optional(PromotedForSchema),
  promotion_of: v.optional(PidReferenceSchema),
  related_links: v.optional(RelatedLinksSchema),
  start_time: v.optional(StartTimeSchema),
  status: v.optional(StatusSchema),
  synopses: v.optional(SynopsesSchema),
  title: v.optional(TitleSchema),
  updated_time: UpdatedTimeSchema,
  uri: v.optional(UriSchema),
  url: v.optional(UrlSchema),
})

export type PromotionSchema = v.InferOutput<typeof PromotionSchema>

export const SeriesSchema = v.strictObject({
  alternate_images_mixin: v.optional(AlternateImagesMixinSchema),
  ancestor_titles: v.optional(AncestorTitlesSchema),
  ancestors: v.optional(ReferenceSchema),
  ancestors_titles: v.optional(AncestorsTitlesSchema),
  availability_mixin: v.optional(AvailabilityMixinSchema),
  contributions_mixin: v.optional(ContributionsMixinSchema),
  embargoed: EmbargoedSchema,
  expected_child_count: v.optional(ExpectedChildCountSchema),
  genre_groupings: v.optional(GenreGroupingsTypeSchema),
  identifiers: v.optional(IdentifiersSchema),
  image_link: v.optional(ImageLinkSchema),
  images_mixin: v.optional(ImagesMixinSchema),
  is_embeddable: v.optional(IsEmbeddableSchema),
  items_for: v.optional(ReferenceSchema),
  master_brand_link: v.optional(MasterBrandLinkSchema),
  partner: PidSchema,
  pid: PidSchema,
  previous_next_mixin: v.optional(PreviousNextMixinSchema),
  programme_formats: v.optional(ProgrammeFormatsSchema),
  programme_type: v.optional(ProgrammeTypeSchema),
  related_links: v.optional(RelatedLinksSchema),
  release_date_group: v.optional(ReleaseDateGroupSchema),
  series_of: v.optional(PidReferenceSchema),
  synopses: v.optional(SynopsesSchema),
  title: v.optional(TitleSchema),
  updated_time: UpdatedTimeSchema,
  uri: v.optional(UriSchema),
})

export type SeriesSchema = v.InferOutput<typeof SeriesSchema>

export const RegionSchema = v.string()

export type RegionSchema = v.InferOutput<typeof RegionSchema>

export const ServiceSchema = v.strictObject({
  date_range: v.optional(DateRangeSchema),
  description: v.optional(DescriptionSchema),
  identifiers: v.optional(IdentifiersSchema),
  ids: v.optional(IdsSchema),
  is_concrete: v.optional(IsConcreteSchema),
  is_downloadable: v.optional(IsDownloadableSchema),
  is_streamable: v.optional(IsStreamableSchema),
  master_brand_link: v.optional(MasterBrandLinkSchema),
  media_type: v.optional(MediaTypeSchema),
  name: v.optional(NameSchema),
  partner: PidSchema,
  region: v.optional(RegionSchema),
  sid: SidSchema,
  type: v.optional(TypeSchema),
  updated_time: v.optional(UpdatedTimeSchema),
})

export type ServiceSchema = v.InferOutput<typeof ServiceSchema>

export const TypesWithIdSchema = v.strictObject({
  types: v.strictObject({
    type: v.pipe(
      v.array(
        v.strictObject({
          id: v.optional(v.string()),
          types: v.strictObject({
            type: v.pipe(v.array(v.partial(v.strictObject({ id: v.string() }))), v.minLength(1)),
          }),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export type TypesWithIdSchema = v.InferOutput<typeof TypesWithIdSchema>

export const VersionTypesWithIdSchema = v.strictObject({
  version_types: v.strictObject({
    version_type: v.pipe(
      v.array(
        v.strictObject({
          id: v.optional(v.string()),
          version_types: v.strictObject({
            version_type: v.pipe(
              v.array(v.partial(v.strictObject({ id: v.string() }))),
              v.minLength(1),
            ),
          }),
        }),
      ),
      v.minLength(1),
    ),
  }),
})

export type VersionTypesWithIdSchema = v.InferOutput<typeof VersionTypesWithIdSchema>

export const WarningSchema = v.partial(
  v.strictObject({ '#text': v.string(), short_description: v.string(), warning_code: v.string() }),
)

export type WarningSchema = v.InferOutput<typeof WarningSchema>

export const WarningTextSchema = v.partial(
  v.strictObject({ '#text': v.string(), length: v.string() }),
)

export type WarningTextSchema = v.InferOutput<typeof WarningTextSchema>

export const WarningsSchema = v.partial(
  v.strictObject({ warning: v.array(WarningSchema), warning_text: v.array(WarningTextSchema) }),
)

export type WarningsSchema = v.InferOutput<typeof WarningsSchema>

export const VersionGroupSchema = v.strictObject({
  version: v.strictObject({
    aspect_ratio: v.optional(v.string()),
    competition_warning: v.optional(CompetitionWarningSchema),
    duration: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
        ),
      ),
    ),
    identifiers: v.optional(IdentifiersSchema),
    ids: v.optional(IdsSchema),
    pid: PidSchema,
    types_with_id: v.optional(TypesWithIdSchema),
    updated_time: UpdatedTimeSchema,
    version: v.strictObject({
      aspect_ratio: v.optional(v.string()),
      competition_warning: v.optional(CompetitionWarningSchema),
      duration: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
          ),
        ),
      ),
      identifiers: v.optional(IdentifiersSchema),
      ids: v.optional(IdsSchema),
      pid: PidSchema,
      types_with_id: v.optional(TypesWithIdSchema),
      updated_time: UpdatedTimeSchema,
      version_of: v.optional(PidReferenceSchema),
      version_types_with_id: v.optional(VersionTypesWithIdSchema),
      warnings: v.optional(WarningsSchema),
    }),
    version_of: v.optional(PidReferenceSchema),
    version_types_with_id: v.optional(VersionTypesWithIdSchema),
    warnings: v.optional(WarningsSchema),
  }),
})

export type VersionGroupSchema = v.InferOutput<typeof VersionGroupSchema>

export const PublicationRightsSchema = v.partial(
  v.strictObject({
    '#text': v.string(),
    context: v.string(),
    platform: v.string(),
    territory: v.string(),
    transport: v.string(),
  }),
)

export type PublicationRightsSchema = v.InferOutput<typeof PublicationRightsSchema>

export const ScheduledPublicationRightsSchema = v.partial(
  v.strictObject({ publication_rights: v.array(PublicationRightsSchema) }),
)

export type ScheduledPublicationRightsSchema = v.InferOutput<
  typeof ScheduledPublicationRightsSchema
>

export const WindowSchema = v.strictObject({
  accurate_programme_time: v.optional(DateRangeSchema),
  ancestor_titles: v.optional(AncestorTitlesSchema),
  ancestors_titles: v.optional(AncestorsTitlesSchema),
  identifiers: v.optional(IdentifiersSchema),
  ids: v.optional(IdsSchema),
  image_link: v.optional(ImageLinkSchema),
  images_mixin: v.optional(ImagesMixinSchema),
  media_availability_time: v.optional(DateRangeSchema),
  partner: PidSchema,
  pid: PidSchema,
  scheduled_publication_rights: v.optional(ScheduledPublicationRightsSchema),
  scheduled_time: v.optional(ScheduledTimeSchema),
  service: v.optional(ServiceReferenceSchema),
  updated_time: v.optional(UpdatedTimeSchema),
  window_of: v.optional(v.array(PidReferenceSchema)),
})

export type WindowSchema = v.InferOutput<typeof WindowSchema>

export const ResultsSchema = v.strictObject({
  availability: v.optional(AvailabilitySchema),
  brand: v.optional(BrandSchema),
  broadcast: v.optional(BroadcastSchema),
  chapter: v.optional(ItemSchema),
  clip: v.optional(ClipSchema),
  collection: v.optional(GroupBodySchema),
  contributor: v.optional(ContributorSchema),
  episode: v.optional(EpisodeSchema),
  franchise: v.optional(GroupBodySchema),
  gallery: v.optional(GroupBodySchema),
  highlight: v.optional(ItemSchema),
  image: v.optional(ImageSchema),
  master_brand: v.optional(MasterBrandSchema),
  more_than: v.optional(v.pipe(v.number(), v.integer())),
  music: v.optional(ItemSchema),
  other: v.optional(ItemSchema),
  page: v.pipe(v.number(), v.integer()),
  page_size: v.pipe(v.number(), v.integer()),
  promotion: v.optional(PromotionSchema),
  season: v.optional(GroupBodySchema),
  series: v.optional(SeriesSchema),
  service: v.optional(ServiceSchema),
  speech: v.optional(ItemSchema),
  total: v.optional(v.pipe(v.number(), v.integer())),
  version_group: v.optional(VersionGroupSchema),
  window: v.optional(WindowSchema),
})

export type ResultsSchema = v.InferOutput<typeof ResultsSchema>

export const NitroSchema = v.partial(
  v.looseObject({
    deprecations: DeprecationsSchema,
    filters: FiltersSchema,
    mixins: MixinsSchema,
    pagination: PaginationSchema,
    results: ResultsSchema,
    sorts: SortsSchema,
  }),
)

export type NitroSchema = v.InferOutput<typeof NitroSchema>

export const OtherSchema = ItemSchema

export type OtherSchema = v.InferOutput<typeof OtherSchema>

export const PartnerSchema = PidSchema

export type PartnerSchema = v.InferOutput<typeof PartnerSchema>

export const PromotionOfSchema = PidReferenceSchema

export type PromotionOfSchema = v.InferOutput<typeof PromotionOfSchema>

export const PublishedTimeSchema = BroadcastTimeSchema

export type PublishedTimeSchema = v.InferOutput<typeof PublishedTimeSchema>

export const ScheduleDateSchema = v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))

export type ScheduleDateSchema = v.InferOutput<typeof ScheduleDateSchema>

export const SeasonSchema = GroupBodySchema

export type SeasonSchema = v.InferOutput<typeof SeasonSchema>

export const SeriesOfSchema = PidReferenceSchema

export type SeriesOfSchema = v.InferOutput<typeof SeriesOfSchema>

export const SpeechSchema = ItemSchema

export type SpeechSchema = v.InferOutput<typeof SpeechSchema>

export const VersionOfSchema = PidReferenceSchema

export type VersionOfSchema = v.InferOutput<typeof VersionOfSchema>

export const WindowOfSchema = PidReferenceSchema

export type WindowOfSchema = v.InferOutput<typeof WindowOfSchema>
