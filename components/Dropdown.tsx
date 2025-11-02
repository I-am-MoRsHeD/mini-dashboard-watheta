/* eslint-disable @typescript-eslint/no-explicit-any */
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface IProps {
  title: string;
  options: {
    title: string;
  }[];
  data: any;
  setData: (value: any) => void;
}

export default function Dropdown({ title, options, data, setData }: IProps) {

  return (
    <div className="*:not-first:mt-2">
      {/* <Label htmlFor={id}>Select with gray background (native)</Label>
      <SelectNative id={id} className="border-transparent bg-muted shadow-none">

        <option value="1">React</option>

      </SelectNative> */}
      <Select value={data} onValueChange={(value) => setData(value)}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder={`filter by ${title}`} />
        </SelectTrigger>
        <SelectContent>
          {/* <SelectItem value="undefined">All</SelectItem> */}
          {options.map((option, idx) => (
            <SelectItem key={idx} value={option.title}>
              {option.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
