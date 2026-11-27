import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@ui-sdk/react/command"
import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog"
import { useState } from "react"
import { profile } from "./content/profile"

interface CommandMenuProps {
  showRaw: boolean
  onToggleRaw: () => void
  onCopyEmail: () => void
  onCopyMarkdown: () => void
}

export function CommandMenu({
  showRaw,
  onToggleRaw,
  onCopyEmail,
  onCopyMarkdown,
}: CommandMenuProps) {
  const [open, setOpen] = useState(false)

  function handleAction(value: string) {
    setOpen(false)
    switch (value) {
      case "book":
        window.open(profile.calendarHref, "_blank", "noopener,noreferrer")
        return
      case "copy-email":
        onCopyEmail()
        return
      case "x":
        window.open(profile.links[0].href, "_blank", "noopener,noreferrer")
        return
      case "github":
        window.open(profile.links[1].href, "_blank", "noopener,noreferrer")
        return
      case "linkedin":
        window.open(profile.links[2].href, "_blank", "noopener,noreferrer")
        return
      case "toggle-raw":
        onToggleRaw()
        return
      case "copy-llms":
        onCopyMarkdown()
        return
      case "open-llms":
        window.open("/llms.txt", "_blank", "noopener,noreferrer")
        return
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        shortcut="mod+k"
        aria-label="Quick actions"
        className="cmd-trigger"
      >
        <DialogShortcut />
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogTitle className="sr-only">Quick jump</DialogTitle>
        <Command onAction={handleAction}>
          <CommandInput
            aria-label="Filter actions"
            placeholder="Type an action..."
          />
          <CommandEmpty>No matching actions.</CommandEmpty>
          <CommandList>
            <CommandGroup>
              <CommandGroupLabel>Contact</CommandGroupLabel>
              <CommandItem
                value="book"
                keywords={["calendar", "call", "meeting", "30"]}
              >
                Book 30 minutes
              </CommandItem>
              <CommandItem
                value="copy-email"
                keywords={["mail", "email", "address"]}
              >
                Copy email address
              </CommandItem>
              <CommandItem value="x" keywords={["twitter", "social"]}>
                Open X
              </CommandItem>
              <CommandItem value="github" keywords={["code", "repos"]}>
                Open GitHub
              </CommandItem>
              <CommandItem value="linkedin" keywords={["resume", "profile"]}>
                Open LinkedIn
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup>
              <CommandGroupLabel>Document</CommandGroupLabel>
              <CommandItem
                value="toggle-raw"
                keywords={["markdown", "raw", "llms"]}
              >
                {showRaw ? "Show rendered page" : "Show raw llms.txt"}
              </CommandItem>
              <CommandItem value="copy-llms" keywords={["markdown", "copy"]}>
                Copy llms.txt
              </CommandItem>
              <CommandItem value="open-llms" keywords={["file", "raw"]}>
                Open /llms.txt
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
