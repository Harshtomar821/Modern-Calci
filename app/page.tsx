"use client"

import * as React from "react"
import { differenceInCalendarDays, format } from "date-fns"
import { DateRange } from "react-day-picker"
import {
  CalendarClock,
  CalendarRange,
  Moon,
  Sun,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

function formatRange(range: DateRange | undefined) {
  if (!range?.from) return "Select a start date"
  if (!range.to) return `${format(range.from, "MMM d, yyyy")} - ...`
  return `${format(range.from, "MMM d, yyyy")} - ${format(range.to, "MMM d, yyyy")}`
}

export default function Page() {
  const [range, setRange] = React.useState<DateRange | undefined>()
  const [eventTitle, setEventTitle] = React.useState("My Plan")
  const [rangeNote, setRangeNote] = React.useState("")
  const [monthMemo, setMonthMemo] = React.useState("")
  const [darkMode, setDarkMode] = React.useState(false)

  const [savedPlan, setSavedPlan] = React.useState<{
    range?: DateRange
    title: string
    rangeNote: string
    monthMemo: string
  } | null>(null)

  React.useEffect(() => {
    // Resolve browser color preference after mount to keep SSR and hydration consistent.
    setDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches)
  }, [])

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode)
  }, [darkMode])

  const handleSubmit = () => {
    setSavedPlan({
      range,
      title: eventTitle,
      rangeNote,
      monthMemo,
    })

    setRange(undefined)
    setEventTitle("")
    setRangeNote("")
    setMonthMemo("")
  }

  const dayCount =
    range?.from && range?.to
      ? differenceInCalendarDays(range.to, range.from) + 1
      : range?.from
        ? 1
        : 0

  const coverage = Math.min(Math.max((dayCount / 31) * 100, 0), 100)

  return (
    <main className="min-h-full bg-background px-4 py-6 md:px-8 md:py-10">
      <div className="mx-auto grid w-full max-w-7xl gap-5 lg:grid-cols-[1.2fr_0.95fr]">
        <Card className="border border-foreground/10 bg-card shadow-sm">
          <CardHeader className="gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge className="bg-primary/90 text-primary-foreground">
                Wall Calendar
              </Badge>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 rounded-full border border-foreground/10 bg-background/80 px-3 py-1.5">
                  <Sun className="size-3.5" />
                  <Switch
                    checked={darkMode}
                    onCheckedChange={setDarkMode}
                    aria-label="Toggle dark mode"
                  />
                  <Moon className="size-3.5" />
                </div>
                <Badge variant="outline" className="gap-1">
                  <CalendarClock className="size-3.5" />
                  {format(new Date(), "MMMM yyyy")}
                </Badge>
              </div>
            </div>
            <CardTitle className="text-balance text-2xl md:text-3xl">
              Plan Your Month Like a Physical Wall Calendar
            </CardTitle>
            <CardDescription>
              Select a start and end date, then save a quick note.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative overflow-hidden rounded-xl border border-foreground/10 bg-linear-to-br from-amber-100 via-orange-50 to-rose-100 p-5 dark:from-slate-800 dark:via-slate-900 dark:to-zinc-800">
              <div className="absolute inset-0 bg-white/45 dark:bg-black/35" />
              <div className="relative z-10 grid gap-3 md:grid-cols-[1.2fr_1fr] md:items-end">
                <div>
                  <p className="font-heading text-xl text-slate-900 dark:text-slate-100 md:text-2xl">
                    Wall Art Panel
                  </p>
                  <p className="mt-1 max-w-md text-sm text-slate-700 dark:text-slate-200">
                    this is a calander to plan your task.
                  </p>
                </div>
                <div className="justify-self-start text-sm text-slate-700 dark:text-slate-200 md:justify-self-end">
                  Keep this area as your monthly theme image space.
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-foreground/10 bg-background p-3 sm:p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CalendarRange className="size-4 text-primary" />
                  <span className="text-sm font-medium">Date Range Selector</span>
                </div>
                <Badge variant="outline">{formatRange(range)}</Badge>
              </div>

              <Calendar
                mode="range"
                numberOfMonths={1}
                selected={range}
                onSelect={setRange}
                className="mx-auto"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col items-stretch gap-3 bg-muted/30 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Coverage this month</p>
              <p className="font-medium">{dayCount} selected day(s)</p>
            </div>
            <div className="w-full sm:w-56">
              <Progress value={coverage} />
            </div>
          </CardFooter>
        </Card>

        <Card className="border border-foreground/10 bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">Integrated Notes</CardTitle>
            <CardDescription>
              Add you notes for the under the selected date range.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="text-sm font-medium" htmlFor="event-title">
              Title
            </label>
            <Input
              id="event-title"
              value={eventTitle}
              onChange={(event) => setEventTitle(event.target.value)}
              placeholder="Name this plan"
            />

            <label className="text-sm font-medium" htmlFor="range-note">
              Range Note
            </label>
            <Textarea
              id="range-note"
              value={rangeNote}
              onChange={(event) => setRangeNote(event.target.value)}
              rows={5}
              placeholder="Add a note for the selected date range"
            />

            <label className="text-sm font-medium" htmlFor="month-memo">
              Monthly Memo
            </label>
            <Textarea
              id="month-memo"
              value={monthMemo}
              onChange={(event) => setMonthMemo(event.target.value)}
              rows={5}
              placeholder="Write a general memo for this month"
            />
          </CardContent>
          <CardFooter className="justify-between">
            <div className="text-xs text-muted-foreground">
             put your notes keep safe and sound, just like sticking a note on a physical wall calendar.
            </div>
            <Button
              variant="outline"
              onClick={() => setRange(undefined)}
            >
              Clear Range
            </Button>
          </CardFooter>

          <Button 
            className="my-4 w-full"
            onClick={handleSubmit}
          >
            Submit Plan
          </Button>
        </Card>
      </div>

      <section className="mx-auto mt-5 w-full max-w-7xl rounded-2xl border border-foreground/10 bg-card p-4 shadow-sm">
        <p className="text-sm font-medium">Current Plan</p>
        {savedPlan ? (
          <>
            <p className="mt-2 text-sm font-medium text-foreground">{savedPlan.title}</p>
            <p className="text-sm text-muted-foreground">{formatRange(savedPlan.range)}</p>
            {savedPlan.rangeNote && (
              <p className="mt-3 text-sm">
                <span className="font-medium">Range Note:</span> {savedPlan.rangeNote}
              </p>
            )}
            {savedPlan.monthMemo && (
              <p className="mt-2 text-sm">
                <span className="font-medium">Monthly Memo:</span> {savedPlan.monthMemo}
              </p>
            )}
          </>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">No plan submitted yet. Fill in your details and click Submit Plan.</p>
        )}
      </section>
    </main>
  )
}