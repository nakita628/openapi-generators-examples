import * as z from 'zod'

export const ErrorSchema = z.object({ Message: z.string().exactOptional() })

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const SubIndustrySchema = z.object({
  Caption: z.string().meta({ description: 'The name of the SubIndustries.' }).exactOptional(),
  ID: z.int().meta({ description: 'Sub Industry ID.' }).exactOptional(),
})

export type SubIndustrySchema = z.infer<typeof SubIndustrySchema>

export const IndustrySchema = z.object({
  Caption: z.string().meta({ description: 'The name of the Industries.' }).exactOptional(),
  ID: z.int().meta({ description: 'Industry ID.' }).exactOptional(),
  SubIndustries: z.array(SubIndustrySchema).exactOptional(),
})

export type IndustrySchema = z.infer<typeof IndustrySchema>

export const JobTypeIDSchema = z
  .union([
    z.literal('Undefined0'),
    z.literal('Full-Time'),
    z.literal('Part-Time'),
    z.literal('Contract'),
    z.literal('Undefined4'),
    z.literal('Undefined5'),
    z.literal('Student'),
    z.literal('Undefined7'),
    z.literal('Undefined8'),
    z.literal('Casual'),
    z.literal('Seasonal'),
    z.literal('Temporary'),
    z.literal('Permanent'),
    z.literal('Co-op'),
    z.literal('Apprenticeship'),
  ])
  .meta({ description: 'The type of work.' })

export type JobTypeIDSchema = z.infer<typeof JobTypeIDSchema>

export const JobTypeSchema = z.object({
  Caption: z.string().meta({ description: 'The name of the Job Type.' }).exactOptional(),
  ID: JobTypeIDSchema.exactOptional(),
})

export type JobTypeSchema = z.infer<typeof JobTypeSchema>

export const RegionIDSchema = z
  .union([
    z.literal('Undefined'),
    z.literal('Vancouver Island/Coast'),
    z.literal('Mainland/Southwest'),
    z.literal('Thompson-Okanagan'),
    z.literal('Kootenay'),
    z.literal('Cariboo'),
    z.literal('North Coast'),
    z.literal('Nechako'),
    z.literal('Northeast'),
  ])
  .meta({ description: 'A region within B.C.' })

export type RegionIDSchema = z.infer<typeof RegionIDSchema>

export const RegionSchema = z.object({
  Caption: z.string().meta({ description: 'The name of the Region.' }).exactOptional(),
  ID: RegionIDSchema.exactOptional(),
})

export type RegionSchema = z.infer<typeof RegionSchema>

export const LocationSchema = z
  .object({
    City: z
      .string()
      .meta({ description: 'The name of the city where the job is located.' })
      .exactOptional(),
    Province: z
      .string()
      .meta({ description: 'The name of the province where the job is located.' })
      .exactOptional(),
    RegionID: RegionSchema.exactOptional(),
    RegionName: z
      .string()
      .meta({ description: 'The name of the region in B.C. where the job is located.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of where a job is located. A job can have up to three associated locations.',
  })

export type LocationSchema = z.infer<typeof LocationSchema>

export const MajorProjectSchema = z.object({
  Caption: z.string().meta({ description: 'The name of the Major Project.' }).exactOptional(),
  ID: z
    .int()
    .meta({
      description:
        'The unique ID of the Major Project in the WorkBC Job Board database. Use this when restricting the Job Feed to only one Major Project.',
    })
    .exactOptional(),
})

export type MajorProjectSchema = z.infer<typeof MajorProjectSchema>

export const RecordTypeSchema = z
  .union([z.literal('Undefined'), z.literal('Update'), z.literal('Delete')])
  .meta({ description: 'The type of change that has happened to this job.' })

export type RecordTypeSchema = z.infer<typeof RecordTypeSchema>

export const JobSchema = z.object({
  EmployerName: z
    .string()
    .meta({ description: 'The name of the employer who is offering the job.' })
    .exactOptional(),
  ExpiryDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "The date that the job will expire. It is the caller's responsibility to remove job postings once they expire. After this date the supplied Url will show a 404 page.",
    })
    .exactOptional(),
  JobDescription: z
    .string()
    .meta({
      description:
        'Details of the job posting. This is limited to 250 characters, and HTML tags are stripped out. For a full description, use the Url property to view the job posting on the WorkBC website.',
    })
    .exactOptional(),
  JobID: z
    .int()
    .meta({ description: 'The unique id of the job in the WorkBC Job Board database.' })
    .exactOptional(),
  JobTitle: z.string().meta({ description: 'The name of the job posting.' }).exactOptional(),
  JobTypes: z
    .array(JobTypeSchema)
    .meta({ description: 'The types of work associated with this job.' })
    .exactOptional(),
  Locations: z
    .array(LocationSchema)
    .meta({ description: 'Details of all of the locations where the job is available.' })
    .exactOptional(),
  MajorProject: MajorProjectSchema.exactOptional(),
  PostedDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date that the job was posted.' })
    .exactOptional(),
  RecordType: RecordTypeSchema.exactOptional(),
  SalaryMax: z.number().exactOptional(),
  SalaryMin: z.number().exactOptional(),
  SalaryMultiplier: z
    .int()
    .meta({
      description:
        'The amount to multiply SalaryMin and SalaryMax by in order to convert to annual values. This is needed if you want to compare salaries for jobs that have been posted using different salary types.',
    })
    .exactOptional(),
  SalaryType: z.string().exactOptional(),
  Url: z
    .string()
    .meta({ description: 'The URL for the live job posting on the WorkBC website.' })
    .exactOptional(),
})

export type JobSchema = z.infer<typeof JobSchema>

export const JobFeedResponseSchema = z.object({ Jobs: z.array(JobSchema).exactOptional() })

export type JobFeedResponseSchema = z.infer<typeof JobFeedResponseSchema>
