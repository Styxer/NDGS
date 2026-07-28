import type { Job } from '../data/jobs.ts'

export const ALL_CATEGORIES = 'הכל'

export function filterJobs(
  jobs: Job[],
  query: string,
  category: string,
): Job[] {
  const needle = query.trim().toLocaleLowerCase('he')

  return jobs.filter((job) => {
    const inCategory =
      category === ALL_CATEGORIES || job.category === category
    const searchable = [
      job.title,
      job.category,
      job.location ?? '',
      job.summary,
    ]
      .join(' ')
      .toLocaleLowerCase('he')

    return inCategory && (!needle || searchable.includes(needle))
  })
}
