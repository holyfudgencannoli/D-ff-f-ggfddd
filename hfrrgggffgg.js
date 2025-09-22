const firstDue = new Date(2025, 8,10)
const nextDueBefore = new Date(2025, 8, 17)
const nextDueAfter = new Date(2025, 8, 24)
const frequency_seconds = 806400
const lastCompletedBefore = null
const lastCompletedAfter = new Date(2025, 8, 14)


const today = new Date()

const ndas = nextDueAfter.getTime() / 1000
const lcas = lastCompletedAfter.getTime() / 1000

const periodStart = ndas - frequency_seconds



console.log("ndas", ndas)
console.log("freq",frequency_seconds)
console.log("per",periodStart)
console.log('last',lcas)


function isCompletedForPeriod(today, periodStart) {
    if(lcas <= periodStart) {
        console.log("Completed for Period")
    }else {
        console.log("Not Completed For Period")
    }
    
    
}

isCompletedForPeriod(today, periodStart)


const [purchaseLogs, setPurchaseLogs] = useState([])

const FetchRawMaterialPurchaseLogs = async () => {
    const res = await fetch("http://10.0.0.45:5000/api/raw-materials/purchase-logs", {
        method: 'GET',
        headers: {
            
            
        },
        credentials: 'include'
    }
    
    const data = res.json()
    
    setPurchaseLogs(data.purchase_logs)
}



const CreateRawMaterialPurchaseLogs = async () => {
    const payload = {
        
    }
    const res = await fetch("http://10.0.0.45:5000/api/raw-materials/purchase-logs", {
        method: 'POST',
        headers: {
            
            
        },
        credentials: 'include',
        body: "",
    })
    
    const data = res.json()
    
    // set logs state to data
}

const [purchaseLogs, setPurchaseLogs] = useState([])

const FetchSpecimenPurchaseLogs = async () => {
    const res = await fetch("http://10.0.0.45:5000/api/specimen/purchase-logs", {
        method: 'GET',
        headers: {
            
            
        },
        credentials: 'include'
    })
    
    const data = res.json()
    
    setPurchaseLogs(data.purchase_logs)
}

const CreateSpecimenPurchaseLogs = async () => {
    const payload = {
        
    }
    const res = await fetch("http://10.0.0.45:5000/api/specimen/purchase-logs", {
        method: 'POST',
        headers: {
            
            
        },
        credentials: 'include',
        body: "",
    })
    
    const data = res.json()
    
    // set logs state to data
}


const FetchRawMaterialPurchaseLogReceipts = async () => {
    const res = await fetch("http://10.0.0.45:5000/api/raw-materials/purchase-logs/receipts", {
        method: 'GET',
        headers: {
            
            
        },
        credentials: 'include'
    })
    
    const data = res.json()
    
    // set logs state to data
}



const CreateRawMaterialPurchaseLogReceipts = async () => {
    const payload = {
        
    }
    const res = await fetch("http://10.0.0.45:5000/api/raw-materials/purchase-logs/receipts", {
        method: 'POST',
        headers: {
            
            
        },
        credentials: 'include',
        body: "",
    })
    
    const data = res.json()
    
    // set logs state to data
}

const [purchaseLogReceipts, setPurchaseLogReceipts] = useState([])

const FetchSpecimenPurchaseLogReceipts = async () => {
    const res = await fetch("http://10.0.0.45:5000/api/specimen/purchase-logs/receipts", {
        method: 'GET',
        headers: {
            
            
        },
        credentials: 'include'
    })
    
    const data = res.json()
    
    setPurchaseLogReceipts(data.purchase_logs)
}

const CreateSpecimenPurchaseLogReceipts = async () => {
    const payload = {
        
    }
    const res = await fetch("http://10.0.0.45:5000/api/specimen/purchase-logs/receipts", {
        method: 'POST',
        headers: {
            
            
        },
        credentials: 'include',
        body: "",
    })
    
    const data = res.json()
    
    // set logs state to data
}
const FetchRawMaterialPurchaseLogs = async () => {
    const res = await fetch("http://10.0.0.45:5000/api/raw-materials/purchase-logs", {
        method: 'GET',
        headers: {
            
            
        },
        credentials: 'include'
    })
    
    const data = res.json()
    
    // set logs state to data
}



const CreateRawMaterialPurchaseLogs = async () => {
    const payload = {
        
    }
    const res = await fetch("http://10.0.0.45:5000/api/raw-materials/purchase-logs", {
        method: 'POST',
        headers: {
            
            
        },
        credentials: 'include',
        body: "",
    })
    
    const data = res.json()
    
    // set logs state to data
}



const FetchSpecimenPurchaseLogs = async () => {
    const res = await fetch("http://10.0.0.45:5000/api/specimen/purchase-logs", {
        method: 'GET',
        headers: {
            
            
        },
        credentials: 'include'
    })
    
    const data = res.json()
    
    // set logs state to data
}

const CreateSpecimenPurchaseLogs = async () => {
    const payload = {
        
    }
    const res = await fetch("http://10.0.0.45:5000/api/specimen/purchase-logs", {
        method: 'POST',
        headers: {
            
            
        },
        credentials: 'include',
        body: "",
    })
    
    const data = res.json()
    
    // set logs state to data
}


const FetchRawMaterialPurchaseLogReceipts = async () => {
    const res = await fetch("http://10.0.0.45:5000/api/raw-materials/purchase-logs/receipts", {
        method: 'GET',
        headers: {
            
            
        },
        credentials: 'include'
    })
    
    const data = res.json()
    
    // set logs state to data
}



const CreateRawMaterialPurchaseLogReceipts = async () => {
    const payload = {
        
    }
    const res = await fetch("http://10.0.0.45:5000/api/raw-materials/purchase-logs/receipts", {
        method: 'POST',
        headers: {
            
            
        },
        credentials: 'include',
        body: "",
    })
    
    const data = res.json()
    
    // set logs state to data
}



const FetchSpecimenPurchaseLogReceipts = async () => {
    const res = await fetch("http://10.0.0.45:5000/api/specimen/purchase-logs/receipts", {
        method: 'GET',
        headers: {
            
            
        },
        credentials: 'include'
    })
    
    const data = res.json()
    
    // set logs state to data
}

const CreateSpecimenPurchaseLogReceipts = async () => {
    const payload = {
        
    }
    const res = await fetch("http://10.0.0.45:5000/api/specimen/purchase-logs/receipts", {
        method: 'POST',
        headers: {
            
            
        },
        credentials: 'include',
        body: "",
    })
    
    const data = res.json()
    
    // set logs state to data
}
