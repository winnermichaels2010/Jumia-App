import React,{useState} from "react"
import TextField from '@mui/material/TextField';

function SearchArea() {

    const [search, setSearch] = useState('')
      return(
                  
        <div className = "relative left-15">
          <input
          className = "bg-gray-100 rounded-3xl h-10 w-120 border-2xl p-2 border-hidden"
          type="text"
            placeholder='search...'
              value={search}
                onChange={(e) => setSearch(e.target.value)}
                  />
          <button onClick={()=> console.log(search)} className="bg-orange-400 rounded-3xl relative right-20.5 h-9 w-20 cursor-pointer ">Search</button>
        </div>
        )
        }

export default SearchArea