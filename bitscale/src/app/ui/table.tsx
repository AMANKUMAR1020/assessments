"use client";

import { DataColumn,DataRow,EmptyDataRow } from "./dummyData";

export default function Table() {
  return (
    <div className="w-full max-h-fit text-slate-600 bg-slate-100">{/*dark:bg-gray-800 dark:text-slate-50*/}
      <table className="min-w-full whitespace-nowrap">
        <thead className="">
          <tr className="">
            { DataColumn ? DataColumn.map((data, index) => {
              return (
                <th key={index} className={`${data.width} border border-slate-300`}>{/*dark:border-slate-900 dark:text-slate-50*/}
                  <div className="flex justify-between p-1 ">
                    <div className="flex justify-start gap-1">
                      <div>{data.logostart}</div>
                      <div>{data.heading}</div>
                    </div>
                    <div>{data.logoend}</div>
                  </div>
                </th>
              );
            }) : "Somethigh went wrong with DataColumn"}
          </tr>
        </thead>

        <tbody>
          {DataRow ? DataRow.map((data, index) => {
            return (
              <tr key={index} className="">

                <td className="border border-slate-300">{/*dark:border-slate-900 dark:text-slate-50*/}<div className="text-center">{data.index}</div></td>
                <td className="border border-slate-300">{data.play}</td>
                <td className="border border-slate-300">{data.date}</td>
                <td className="border border-slate-300">
                  <div className="flex justify-start gap-1">
                    <div>{data.status && data.status}</div>
                    <div>{data.action}</div>
                  </div>
                </td>
                <td className="border border-slate-300">
                  <div className="flex justify-start gap-1">
                      <div>{data.logo}</div>
                      <div>{data.enrich}</div>
                  </div>
                </td>
                <td className="border border-slate-300">{data.addSection}</td>
              </tr>
            );
          }) : "Something went wrong with DataRow"}
        </tbody>

        <tbody>
          {EmptyDataRow ? EmptyDataRow.map((data, index) => {
            return (
              <tr key={index} className="">
                <td className="border border-slate-300">{/*dark:border-slate-900 dark:text-slate-50*/}<div className="text-center">{data.index && data.index}</div></td>
                <td className="border border-slate-300">{data.play.length > 1 && data.play}</td>
                <td className="border border-slate-300">{data.date.length > 1 && data.date}</td>
                <td className="border border-slate-300">
                  <div className="flex justify-start gap-1">
                    <div>{data.status && data.status}</div>
                    <div>{data.action.length > 1 && data.action}</div>
                  </div>
                </td>
                <td className="border border-slate-300">
                <div className="flex justify-start gap-1 h-6">
                    <div>{data.logo.length > 1 && data.logo}</div>
                    <div>{data.enrich.length > 1 && data.enrich}</div>
                </div>
                </td>
                <td className="border border-slate-300">{data.addSection}</td>
              </tr>
            );
          }): "Something went wrong with EmptyDataRow"}
        </tbody>
      </table>
    </div>
  );
}