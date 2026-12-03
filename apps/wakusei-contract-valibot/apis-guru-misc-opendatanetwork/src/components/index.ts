import * as v from 'valibot'

export const DataAvailabilitySchema = v.any()

export type DataAvailabilitySchema = v.InferOutput<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = v.any()

export type DataConstraintsSchema = v.InferOutput<typeof DataConstraintsSchema>

export const DataValuesSchema = v.any()

export type DataValuesSchema = v.InferOutput<typeof DataValuesSchema>

export const EntityLookupSchema = v.any()

export type EntityLookupSchema = v.InferOutput<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = v.any()

export type EntityRelationshipsSchema = v.InferOutput<typeof EntityRelationshipsSchema>

export const MapCreationSchema = v.any()

export type MapCreationSchema = v.InferOutput<typeof MapCreationSchema>

export const SearchDatasetsSchema = v.any()

export type SearchDatasetsSchema = v.InferOutput<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = v.any()

export type SearchQuestionsSchema = v.InferOutput<typeof SearchQuestionsSchema>

export const SuggestionsSchema = v.any()

export type SuggestionsSchema = v.InferOutput<typeof SuggestionsSchema>
