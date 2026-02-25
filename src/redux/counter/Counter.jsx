import React from 'react'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, multiply, multiplyByAmount, incrementByAmount } from './counterSlice'

const Counter = () => {
    const count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch()

    const [amount, setAmount] = useState(5)

    return (
        
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>Redux Toolkit Counter</h1>

            <div style={{ fontSize: '3rem', margin: '20px' }}>
                {count}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                <button onClick={() => dispatch(decrement())}>
                    -
                </button>

                <button onClick={() => dispatch(increment())}>
                    +
                </button>
            </div>

            <div style={{ marginTop: '20px' }}>
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    style={{ padding: '5px', width: '60px', textAlign: 'center' }}
                />
                <button
                    onClick={() => dispatch(incrementByAmount(amount))}
                    style={{ marginLeft: '10px', padding: '5px 10px' }}
                >
                    Add Amount
                </button>
            </div>
        </div>

    )
}

export default Counter
